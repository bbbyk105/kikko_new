import { createReservation } from "@/app/actions/reservation";
import { sendResendEmail } from "@/lib/email/resend";
import { todayJst } from "@/lib/reservation-time";
import { getSupabase } from "@/lib/supabase";

// 予約を保存した後の、重なりの確かめ直しが失敗したとき
jest.mock("server-only", () => ({}));
jest.mock("@/lib/turnstile", () => ({ verifyHuman: jest.fn(async () => ({ ok: true })) }));
jest.mock("@/lib/rate-limit", () => ({
  ...jest.requireActual("@/lib/rate-limit"),
  allowEmailSend: jest.fn(async () => true),
}));
jest.mock("@/lib/email/resend", () => ({ sendResendEmail: jest.fn() }));
jest.mock("@/lib/reservation-service", () => ({ customerLinksFor: jest.fn(async () => null) }));
jest.mock("@/lib/supabase", () => ({ getSupabase: jest.fn() }));
jest.mock("@opennextjs/cloudflare", () => ({ getCloudflareContext: jest.fn() }));

type QueryResult = { data: unknown[] | null; error: { message: string } | null };

const EMPTY: QueryResult = { data: [], error: null };
const DOWN: QueryResult = { data: null, error: { message: "timeout" } };

const insert = jest.fn();
const remove = jest.fn();
const sameDayQuery = jest.fn<Promise<QueryResult>, []>();
const savedFrom = process.env.RESEND_FROM;
let input: Parameters<typeof createReservation>[0];

beforeEach(() => {
  jest.clearAllMocks();
  sameDayQuery.mockReset();
  jest.spyOn(console, "error").mockImplementation(() => {});
  process.env.RESEND_FROM = "test <noreply@example.com>";
  jest.mocked(sendResendEmail).mockResolvedValue({ ok: true, id: "mail" });
  input = {
    type: "private",
    date: todayJst(),
    time: null,
    peopleCount: 30,
    name: "山田 太郎",
    email: "taro@example.com",
    phone: null,
    message: "貸切を希望します",
  };
  insert.mockReturnValue({
    select: () => ({
      single: async () => ({ data: { id: "new", created_at: "2026-01-01T00:00:10Z" }, error: null }),
    }),
  });
  remove.mockReturnValue({ eq: async () => ({ error: null }) });
  jest.mocked(getSupabase).mockReturnValue({
    from: () => ({ select: () => ({ eq: () => ({ neq: sameDayQuery }) }), insert, delete: remove }),
  } as unknown as ReturnType<typeof getSupabase>);
});

afterEach(() => jest.restoreAllMocks());

afterAll(() => {
  if (savedFrom === undefined) delete process.env.RESEND_FROM;
  else process.env.RESEND_FROM = savedFrom;
});

const mails = () => jest.mocked(sendResendEmail).mock.calls.map(([mail]) => mail);

it("確かめ直しに失敗し続けても受付とし、お店には重なりが未確認と知らせる", async () => {
  sameDayQuery.mockResolvedValueOnce(EMPTY).mockResolvedValue(DOWN);

  expect(await createReservation(input, "token")).toEqual({ success: true, reservationId: "new" });
  expect(remove).not.toHaveBeenCalled();
  expect(mails()).toHaveLength(2);
  expect(mails()[0].text).toContain("重なりを確認できませんでした");
  expect(mails()[1].to).toBe("taro@example.com");
  expect(mails()[1].text).not.toContain("重なりを確認できませんでした");
});

it("確かめ直しが1回だけ失敗したら、もう一度確かめて、先客がいれば取り消す", async () => {
  const earlier = {
    id: "earlier",
    type: "private",
    date: input.date,
    time: null,
    name: "先客",
    created_at: "2026-01-01T00:00:00Z",
  };
  sameDayQuery
    .mockResolvedValueOnce(EMPTY)
    .mockResolvedValueOnce(DOWN)
    .mockResolvedValueOnce({ data: [earlier], error: null });

  const result = await createReservation(input, "token");
  expect(result.success).toBe(false);
  expect(result.error).toContain("ほかのご予約で埋まってしまいました");
  expect(remove).toHaveBeenCalledTimes(1);
  expect(sendResendEmail).not.toHaveBeenCalled();
});

it("保存の前に確かめられなければ、保存しない", async () => {
  sameDayQuery.mockResolvedValue(DOWN);
  expect((await createReservation(input, "token")).success).toBe(false);
  expect(insert).not.toHaveBeenCalled();
});
