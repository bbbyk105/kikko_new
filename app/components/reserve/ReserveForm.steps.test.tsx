import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { FieldErrors } from "react-hook-form";
import type { ReserveFormData } from "@/lib/validation/reserve-form";
import ReserveForm from "./ReserveForm";

// 画面と、本物の入力チェック（reserveFormSchema）・ステップの進み方のつながり
type Form = {
  setValue: (name: keyof ReserveFormData, value: string) => void;
  control: { _formState: { errors: FieldErrors<ReserveFormData> } };
};

const mockSetStep = jest.fn();
let mockStep = "form";
let mockForm: Form;
let mockSubmit: () => Promise<void>;
let mockErrors: FieldErrors<ReserveFormData> = {};

jest.mock("@/app/actions/reservation", () => ({ createReservation: jest.fn() }));
jest.mock("@/app/hooks/use-customer-prefill", () => ({ useCustomerPrefill: jest.fn() }));
jest.mock("@/app/hooks/use-reserve-steps", () => ({
  useReserveSteps: () => ({ step: mockStep, setStep: mockSetStep, currentNumber: 3, canNavigate: () => false }),
}));
jest.mock("./ReserveCalendar", () => ({ __esModule: true, default: () => null }));
// 動きは本物のまま、送信の処理を取り出し、検証の後のエラーを描画に渡せるようにする
jest.mock("react-hook-form", () => {
  const actual = jest.requireActual("react-hook-form");
  return {
    ...actual,
    useForm: (options: unknown) => {
      const form = actual.useForm(options);
      mockForm = form;
      return {
        ...form,
        formState: { errors: mockErrors },
        handleSubmit: (onSubmit: unknown) => (mockSubmit = form.handleSubmit(onSubmit)),
      };
    },
  };
});

const render = () => renderToStaticMarkup(<ReserveForm contactInfo={null} initialType="private" />);

beforeEach(() => {
  jest.clearAllMocks();
  mockStep = "form";
  mockErrors = {};
});
afterEach(() => jest.restoreAllMocks());

describe("情報入力", () => {
  async function submit(numberOfPeople: string) {
    render();
    mockForm.setValue("name", "山田 太郎");
    mockForm.setValue("email", "taro@example.com");
    mockForm.setValue("message", "懇親会");
    mockForm.setValue("numberOfPeople", numberOfPeople);
    await mockSubmit();
    mockErrors = mockForm.control._formState.errors;
    return render();
  }

  it("貸切で人数が空なら、進まずに人数の欄へエラーを出す", async () => {
    const html = await submit("");
    expect(mockSetStep).not.toHaveBeenCalled();
    expect(html).toMatch(/id="numberOfPeople-error"[^>]*>人数を入力してください/);
  });

  it("人数を入れれば、確認へ進む", async () => {
    const html = await submit("30名");
    expect(mockSetStep).toHaveBeenCalledWith("confirm");
    expect(html).not.toContain("numberOfPeople-error");
  });
});

describe("日時選択の「次へ進む」", () => {
  /** 日付を選んだ状態で描く。state の並びは、種別・日付・時間・空きを確認できたか */
  function nextDisabled(available: boolean) {
    mockStep = "calendar";
    const useState = React.useState;
    const preset: unknown[] = ["private", new Date(2026, 9, 1), undefined, available];
    let index = 0;
    jest.spyOn(React, "useState").mockImplementation(((initial: unknown) => {
      const state = useState(initial);
      const i = index++;
      return i < preset.length ? [preset[i], state[1]] : state;
    }) as unknown as typeof React.useState);
    const button = render().match(/<button[^>]*>次へ進む<\/button>/)?.[0] ?? "";
    expect(button).not.toBe("");
    return / disabled=/.test(button);
  }

  it("選んだ日の空きを確認できていなければ押せない", () => {
    expect(nextDisabled(false)).toBe(true);
  });

  it("確認できていれば押せる", () => {
    expect(nextDisabled(true)).toBe(false);
  });
});
