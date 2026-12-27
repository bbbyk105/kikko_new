import { saveReservation } from "@/app/actions/admin-reservations";
import { sendResendEmail } from "@/lib/email/resend";
import { getSupabase, type Reservation } from "@/lib/supabase";

// 管理画面で編集している間に、お客様がキャンセルした予約を保存しようとしたとき
jest.mock("server-only", () => ({}));
jest.mock("@/lib/admin-auth", () => ({
  authenticateAdmin: jest.fn(async () => ({ ok: true, email: "staff@example.com" })),
}));
jest.mock("@/lib/email/resend", () => ({ sendResendEmail: jest.fn(async () => ({ ok: true, id: "mail" })) }));
jest.mock("@/lib/reservation-service", () => ({ customerLinksFor: jest.fn(async () => null) }));
jest.mock("@/lib/supabase", () => ({ getSupabase: jest.fn() }));

const ID = "11111111-1111-4111-8111-111111111111";
let row: Reservation | null;

type Filter = (r: Reservation) => boolean;

/** 1行だけの reservations。eq / neq / in の条件に合うときだけ、更新・取得する */
function table() {
  const query = (patch?: Partial<Reservation>) => {
    const filters: Filter[] = [];
    const run = () => {
      const hit = row && filters.every((f) => f(row as Reservation));
      if (hit && patch) row = { ...(row as Reservation), ...patch };
      return hit ? [row] : [];
    };
    const q = {
      select: () => q,
      eq: (key: keyof Reservation, v: unknown) => (filters.push((r) => r[key] === v), q),
      neq: (key: keyof Reservation, v: unknown) => (filters.push((r) => r[key] !== v), q),
      in: (key: keyof Reservation, v: unknown[]) => (filters.push((r) => v.includes(r[key])), q),
      maybeSingle: async () => ({ data: run()[0] ?? null, error: null }),
      then: (resolve: (value: unknown) => unknown) => resolve({ data: run(), error: null }),
    };
    return q;
  };
  return { select: () => query(), update: (patch: Partial<Reservation>) => query(patch) };
}

const input = {
  type: "visitor" as const,
  date: "2026-10-02",
  time: "11:00",
  peopleCount: null,
  name: "山田 太郎",
  email: "taro@example.com",
  phone: null,
  message: null,
  status: "confirmed" as const,
};
const save = () => saveReservation(input, { id: ID, notify: true, force: false });
const savedFrom = process.env.RESEND_FROM;

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(console, "info").mockImplementation(() => {});
  process.env.RESEND_FROM = "test <noreply@example.com>";
  jest.mocked(getSupabase).mockReturnValue({ from: table } as unknown as ReturnType<typeof getSupabase>);
  row = {
    id: ID,
    created_at: "2026-01-01T00:00:00Z",
    type: "visitor",
    date: "2026-10-01",
    time: "10:00",
    people_count: null,
    name: "山田 太郎",
    email: "taro@example.com",
    phone: null,
    message: null,
    status: "confirmed",
  };
});

afterAll(() => {
  if (savedFrom === undefined) delete process.env.RESEND_FROM;
  else process.env.RESEND_FROM = savedFrom;
});

it("キャンセル済みなら保存せずに断り、お客様にメールを送らない", async () => {
  row = { ...(row as Reservation), status: "cancelled" };
  const result = await save();
  expect(result).toMatchObject({ ok: false, reason: "invalid", error: expect.stringContaining("キャンセル") });
  expect(row?.date).toBe("2026-10-01");
  expect(sendResendEmail).not.toHaveBeenCalled();
});

it("キャンセルされていなければ保存して知らせる", async () => {
  expect(await save()).toMatchObject({ ok: true, notified: true });
  expect(row?.date).toBe("2026-10-02");
  expect(sendResendEmail).toHaveBeenCalledTimes(1);
});

it("予約が無ければ、見つからないと知らせる", async () => {
  row = null;
  expect(await save()).toMatchObject({ ok: false, reason: "invalid", error: "予約が見つかりません。" });
});
