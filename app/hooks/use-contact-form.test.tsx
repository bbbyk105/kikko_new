import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { submitContactInquiry } from "@/app/actions/contact";
import { validateContact } from "@/lib/validation/contact";
import { useContactForm } from "./use-contact-form";

jest.mock("@/app/actions/contact", () => ({ submitContactInquiry: jest.fn() }));
jest.mock("@/lib/validation/contact", () => ({ validateContact: jest.fn() }));

afterEach(() => jest.restoreAllMocks());

/** 画面を動かす道具が無いので、setState に渡った値を順に控えて確かめる */
async function submitOnce() {
  const updates: unknown[] = [];
  const useState = React.useState;
  jest.spyOn(React, "useState").mockImplementation(((initial: unknown) => {
    const [value] = useState(initial);
    return [value, (next: unknown) => updates.push(next)];
  }) as unknown as typeof React.useState);

  const reset = jest.fn();
  let form!: ReturnType<typeof useContactForm>;
  function Probe() {
    form = useContactForm(undefined, { token: "token", reset });
    return null;
  }
  renderToStaticMarkup(<Probe />);
  await form.handleSubmit({ preventDefault: () => {} } as React.FormEvent);
  return { updates, reset };
}

beforeEach(() => {
  jest.mocked(validateContact).mockReturnValue({ success: true, data: {} } as ReturnType<typeof validateContact>);
});

it("通信が切れても送信中のままにせず、知らせて、トークンを取り直す", async () => {
  jest.mocked(submitContactInquiry).mockRejectedValue(new TypeError("Failed to fetch"));
  const { updates, reset } = await submitOnce();
  // 送信中の true の後に false へ戻る
  expect(updates.lastIndexOf(false)).toBeGreaterThan(updates.indexOf(true));
  expect(updates).toContainEqual(expect.stringContaining("送信できたか確認できませんでした"));
  // 控えのメールは送らない設定もあるので、メールの有無で送り直しを判断させない
  expect(updates.filter((value) => typeof value === "string").join()).not.toMatch(/メール|もう一度お試し/);
  expect(reset).toHaveBeenCalledTimes(1);
});

it("送信できたら完了にする", async () => {
  jest.mocked(submitContactInquiry).mockResolvedValue({ success: true });
  const { updates, reset } = await submitOnce();
  // 送信中 → 送信済み → 送信中を解除
  expect(updates.filter((value) => typeof value === "boolean")).toEqual([true, true, false]);
  expect(reset).toHaveBeenCalledTimes(1);
});
