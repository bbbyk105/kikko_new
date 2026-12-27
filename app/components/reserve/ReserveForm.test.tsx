import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createReservation } from "@/app/actions/reservation";
import ReserveForm from "./ReserveForm";
import ReserveSummary from "./ReserveSummary";

const mockReset = jest.fn();
const mockSetStep = jest.fn();

jest.mock("@/app/actions/reservation", () => ({ createReservation: jest.fn() }));
jest.mock("@/app/hooks/use-customer-prefill", () => ({ useCustomerPrefill: jest.fn() }));
jest.mock("@/app/hooks/use-reserve-steps", () => ({
  useReserveSteps: () => ({ step: "confirm", setStep: mockSetStep, currentNumber: 4, canNavigate: () => false }),
}));
jest.mock("@/app/components/ui/turnstile", () => ({
  useTurnstile: () => ({ token: "token", ready: true, failed: false, reset: mockReset, widgetProps: {} }),
  Turnstile: () => null,
  TurnstileFailedNotice: () => null,
}));
// 入力の検証は lib/validation/reserve-form.test.ts で確かめる
jest.mock("@hookform/resolvers/zod", () => ({
  zodResolver: () => async (values: unknown) => ({ values, errors: {} }),
}));
jest.mock("./ReserveSummary", () => ({ __esModule: true, default: jest.fn(() => null) }));

beforeEach(() => jest.clearAllMocks());
afterEach(() => jest.restoreAllMocks());

/** 確認画面で送信する。setState に渡った値を順に控えて返す */
async function submitOnce() {
  const updates: unknown[] = [];
  const useState = React.useState;
  jest.spyOn(React, "useState").mockImplementation(((initial: unknown) => {
    const [value] = useState(initial);
    return [value, (next: unknown) => updates.push(next)];
  }) as unknown as typeof React.useState);
  renderToStaticMarkup(<ReserveForm contactInfo={null} initialType="private" />);
  await jest.mocked(ReserveSummary).mock.calls[0][0].onSubmit();
  return updates;
}

it("通信が切れても送信中のままにせず、知らせて、トークンを取り直す", async () => {
  jest.mocked(createReservation).mockRejectedValue(new TypeError("Failed to fetch"));
  const updates = await submitOnce();
  expect(updates.lastIndexOf(false)).toBeGreaterThan(updates.indexOf(true));
  expect(updates).toContainEqual(expect.stringContaining("送信できたか確認できませんでした"));
  // 控えのメールは送らない設定もあるので、メールの有無で送り直しを判断させない
  const shown = updates.filter((value) => typeof value === "string").join();
  expect(shown).not.toContain("メール");
  expect(shown).toContain("もう一度送信する前に、お電話");
  expect(mockReset).toHaveBeenCalledTimes(1);
  expect(mockSetStep).not.toHaveBeenCalled();
});

it("受け付けられたら完了画面へ進む", async () => {
  jest.mocked(createReservation).mockResolvedValue({ success: true, reservationId: "new" });
  await submitOnce();
  expect(mockSetStep).toHaveBeenCalledWith("complete");
  expect(mockReset).toHaveBeenCalledTimes(1);
});
