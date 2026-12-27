import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { useReservationAvailability } from "./use-reservation-availability";

jest.mock("@/app/actions/reservation-availability", () => ({ getReservationAvailability: jest.fn() }));

afterEach(() => jest.restoreAllMocks());

const data = { privateDates: ["2026-10-31"], bookedTimesByDate: { "2026-10-30": ["10:00"] } };
const OCTOBER = "2026-09-27_2026-10-31";

/** 10月の結果を持っている状態で、start〜end を表示する */
function show(start: string, end: string, error = false) {
  jest
    .spyOn(React, "useState")
    .mockImplementation((() => [{ key: OCTOBER, data, error }, () => {}]) as unknown as typeof React.useState);
  let result!: ReturnType<typeof useReservationAvailability>;
  function Probe() {
    result = useReservationAvailability(start, end);
    return null;
  }
  renderToStaticMarkup(<Probe />);
  return result;
}

it("月を切り替えた直後は読み込み中とし、前の月の結果を返さない", () => {
  const result = show("2026-10-25", "2026-11-30");
  expect(result.loading).toBe(true);
  expect(result.error).toBe(false);
  expect([...result.privateDates]).toEqual([]);
  expect(result.bookedTimesByDate).toEqual({});
});

it("失敗した後に月を切り替えたら、読み込み中に戻る", () => {
  expect(show("2026-10-25", "2026-11-30", true)).toMatchObject({ loading: true, error: false });
});

it("表示中の月の結果は、そのまま返す", () => {
  const result = show("2026-09-27", "2026-10-31");
  expect(result).toMatchObject({ loading: false, error: false, bookedTimesByDate: data.bookedTimesByDate });
  expect([...result.privateDates]).toEqual(data.privateDates);
});
