import { renderToStaticMarkup } from "react-dom/server";
import { addDays, startOfDay } from "date-fns";
import { useReservationAvailability } from "@/app/hooks/use-reservation-availability";
import type { BookingMode } from "@/lib/reservation-time";
import ReserveCalendar from "./ReserveCalendar";

jest.mock("@/app/hooks/use-reservation-availability", () => ({ useReservationAvailability: jest.fn() }));

function render(mode: BookingMode, error: boolean) {
  jest.mocked(useReservationAvailability).mockReturnValue({
    privateDates: new Set<string>(),
    bookedTimesByDate: {},
    loading: false,
    error,
  });
  return renderToStaticMarkup(
    <ReserveCalendar
      selectedDate={addDays(startOfDay(new Date()), 1)}
      selectedTime={undefined}
      onSelectDate={() => {}}
      onSelectTime={() => {}}
      mode={mode}
    />,
  );
}

/** 日付のボタン（中が <span>数字</span> で始まるもの）のうち、選べるものの数 */
const selectableDays = (html: string) =>
  (html.match(/<button[^>]*><span>\d+<\/span>/g) ?? []).filter((tag) => !tag.includes("disabled")).length;
/** 日付の下の点（空きあり・満席） */
const dayDots = (html: string) => (html.match(/absolute bottom-1/g) ?? []).length;

describe.each<BookingMode>(["visitor", "meeting", "private"])("空き状況を確認できないとき（%s）", (mode) => {
  it("空きとも満席とも表示せず、日付を選べない", () => {
    const html = render(mode, true);
    expect(html).toContain("空き状況の取得に失敗しました");
    expect(selectableDays(html)).toBe(0);
    expect(dayDots(html)).toBe(0);
  });

  it("確認できたときは、日付を選べる", () => {
    const html = render(mode, false);
    expect(selectableDays(html)).toBeGreaterThan(0);
    expect(dayDots(html)).toBeGreaterThan(0);
  });
});

it("選んだ日の時間帯も、予約可とは表示しない", () => {
  expect(render("visitor", false)).toContain("予約可");
  expect(render("visitor", true)).not.toContain("予約可");
  expect(render("meeting", false)).toContain("meeting-start");
  expect(render("meeting", true)).not.toContain("meeting-start");
});
