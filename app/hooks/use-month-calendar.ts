import { useMemo, useState } from "react";
import { addMonths, isAfter, isBefore, startOfMonth, subMonths } from "date-fns";
import { buildMonthGrid, toMonthKey } from "@/lib/calendar";

/** 月表示カレンダーの表示月と日付グリッド。initialDate の月から始め、minDate〜maxDate の月の外へは移動しない */
export function useMonthCalendar({
  minDate,
  maxDate,
  initialDate,
}: {
  minDate: Date;
  maxDate: Date;
  initialDate?: Date;
}) {
  // Date は毎レンダーで参照が変わるため、月キー（yyyy-MM）で状態を持つ
  const [monthKey, setMonthKey] = useState(() => toMonthKey(initialDate ?? new Date()));
  const grid = useMemo(() => buildMonthGrid(monthKey), [monthKey]);

  const canGoPrev = isAfter(grid.monthAnchor, startOfMonth(minDate));
  const canGoNext = isBefore(grid.monthAnchor, startOfMonth(maxDate));

  const goPrev = () => {
    if (canGoPrev) setMonthKey(toMonthKey(subMonths(grid.monthAnchor, 1)));
  };
  const goNext = () => {
    if (canGoNext) setMonthKey(toMonthKey(addMonths(grid.monthAnchor, 1)));
  };

  return { ...grid, canGoPrev, canGoNext, goPrev, goNext };
}
