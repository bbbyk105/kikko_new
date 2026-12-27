import { getReservationAvailability } from "@/app/actions/reservation-availability";
import { getSupabase } from "@/lib/supabase";

jest.mock("@/lib/supabase", () => ({ getSupabase: jest.fn() }));

function mockRows(result: { data: unknown[] | null; error: { message: string } | null }) {
  const range = { gte: () => ({ lte: () => ({ neq: async () => result }) }) };
  jest
    .mocked(getSupabase)
    .mockReturnValue({ from: () => ({ select: () => range }) } as unknown as ReturnType<typeof getSupabase>);
}

beforeEach(() => {
  jest.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => jest.restoreAllMocks());

it("予約を読めなければ、予約なしではなく失敗として返す", async () => {
  mockRows({ data: null, error: { message: "timeout" } });
  await expect(getReservationAvailability("2026-10-01", "2026-10-31")).rejects.toThrow();
});

it("DB に接続できないときも、失敗として返す", async () => {
  jest.mocked(getSupabase).mockImplementation(() => {
    throw new Error("connection");
  });
  await expect(getReservationAvailability("2026-10-01", "2026-10-31")).rejects.toThrow();
});

it("読めたときは、貸切の日と会議室の時間を返す", async () => {
  mockRows({
    data: [
      { date: "2026-10-02", time: null, type: "private" },
      { date: "2026-10-03", time: "10:00-12:00", type: "meeting" },
    ],
    error: null,
  });
  expect(await getReservationAvailability("2026-10-01", "2026-10-31")).toEqual({
    privateDates: ["2026-10-02"],
    bookedTimesByDate: { "2026-10-03": ["10:00", "11:00"] },
  });
});
