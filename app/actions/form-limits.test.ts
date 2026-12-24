import { submitContactInquiry } from "@/app/actions/contact";
import { createReservation } from "@/app/actions/reservation";
import { sendResendEmail } from "@/lib/email/resend";
import { allowEmailSend } from "@/lib/rate-limit";
import { todayJst } from "@/lib/reservation-time";
import { getSupabase } from "@/lib/supabase";
import { verifyHuman } from "@/lib/turnstile";

// お問い合わせと予約は、入力されたメールアドレスへ控えを送る。回数制限を超えたら、保存も送信もしない
jest.mock("server-only", () => ({}));
jest.mock("@/lib/turnstile", () => ({ verifyHuman: jest.fn() }));
jest.mock("@/lib/rate-limit", () => ({
  ...jest.requireActual("@/lib/rate-limit"),
  allowEmailSend: jest.fn(),
}));
jest.mock("@/lib/email/resend", () => ({ sendResendEmail: jest.fn() }));
jest.mock("@/lib/reservation-service", () => ({ customerLinksFor: jest.fn(async () => null) }));
jest.mock("@/lib/supabase", () => ({ getSupabase: jest.fn() }));
jest.mock("@opennextjs/cloudflare", () => ({ getCloudflareContext: jest.fn() }));

const LIMIT_ERROR = "短い時間に続けて送信されました。1分ほどおいてから、もう一度お試しください。";

const contact = {
  name: "山田 太郎",
  email: "taro@example.com",
  inquiryType: "general" as const,
  message: "見学したいです",
};

/** 貸切は時間を持たないので、今日でも「過ぎた時間」にならない */
const reservation = {
  type: "private",
  date: "",
  time: null,
  peopleCount: null,
  name: "山田 太郎",
  email: "taro@example.com",
  phone: null,
  message: "貸切を希望します",
};

const insert = jest.fn();
const savedFrom = process.env.RESEND_FROM;

beforeEach(() => {
  jest.clearAllMocks();
  // 読み込み時に決めると、日付が変わる時刻をまたいだときに過去の日付になる
  reservation.date = todayJst();
  process.env.RESEND_FROM = "test <noreply@example.com>";
  jest.mocked(verifyHuman).mockResolvedValue({ ok: true });
  jest.mocked(allowEmailSend).mockResolvedValue(true);
  jest.mocked(sendResendEmail).mockResolvedValue({ ok: true, id: "mail" });
  insert.mockReturnValue({
    select: () => ({
      single: async () => ({ data: { id: "new", created_at: "2026-01-01T00:00:00Z" }, error: null }),
    }),
  });
  const sameDay = { eq: () => ({ neq: async () => ({ data: [], error: null }) }) };
  jest
    .mocked(getSupabase)
    .mockReturnValue({ from: () => ({ select: () => sameDay, insert }) } as unknown as ReturnType<typeof getSupabase>);
});

afterAll(() => {
  if (savedFrom === undefined) delete process.env.RESEND_FROM;
  else process.env.RESEND_FROM = savedFrom;
});

describe("お問い合わせの回数制限", () => {
  it("超えたらメールを送らずに断る", async () => {
    jest.mocked(allowEmailSend).mockResolvedValue(false);
    expect(await submitContactInquiry(contact, "token")).toEqual({ success: false, error: LIMIT_ERROR });
    expect(sendResendEmail).not.toHaveBeenCalled();
  });

  it("範囲内なら、お店とお客様に送る", async () => {
    expect(await submitContactInquiry(contact, "token")).toEqual({ success: true });
    expect(sendResendEmail).toHaveBeenCalledTimes(2);
  });
});

describe("予約の回数制限", () => {
  it("超えたら保存もメール送信もせずに断る", async () => {
    jest.mocked(allowEmailSend).mockResolvedValue(false);
    expect(await createReservation(reservation, "token")).toEqual({ success: false, error: LIMIT_ERROR });
    expect(insert).not.toHaveBeenCalled();
    expect(sendResendEmail).not.toHaveBeenCalled();
  });

  it("範囲内なら保存して、お店とお客様に送る", async () => {
    expect(await createReservation(reservation, "token")).toEqual({ success: true, reservationId: "new" });
    expect(insert).toHaveBeenCalledTimes(1);
    expect(sendResendEmail).toHaveBeenCalledTimes(2);
  });
});
