import { getCloudflareContext } from "@opennextjs/cloudflare";
import { headers } from "next/headers";
import { allowEmailSend } from "@/lib/rate-limit";

jest.mock("server-only", () => ({}));
jest.mock("@opennextjs/cloudflare", () => ({ getCloudflareContext: jest.fn() }));
jest.mock("next/headers", () => ({ headers: jest.fn() }));

/** Cloudflare の回数制限のまね（同じキーは limit 回まで） */
function limiter(limit: number) {
  const counts = new Map<string, number>();
  return {
    limit: jest.fn(async ({ key }: { key: string }) => {
      const n = (counts.get(key) ?? 0) + 1;
      counts.set(key, n);
      return { success: n <= limit };
    }),
  };
}

const bind = (env: object) =>
  jest.mocked(getCloudflareContext).mockReturnValue({ env } as unknown as ReturnType<typeof getCloudflareContext>);

beforeEach(() => {
  jest.mocked(headers).mockResolvedValue(new Headers({ "cf-connecting-ip": "192.0.2.1" }) as never);
  bind({ EMAIL_SEND_LIMITER: limiter(2), IP_SEND_LIMITER: limiter(5) });
});

afterEach(() => jest.restoreAllMocks());

it("同じ操作を同じアドレスで続けると、3 回目を断る（大文字小文字と空白は同じとみなす）", async () => {
  expect(await allowEmailSend("contact", "taro@example.com")).toBe(true);
  expect(await allowEmailSend("contact", " Taro@Example.com ")).toBe(true);
  expect(await allowEmailSend("contact", "taro@example.com")).toBe(false);
});

it("問い合わせとログイン用リンクを使ったあとでも、予約は断らない", async () => {
  await allowEmailSend("contact", "taro@example.com");
  await allowEmailSend("login", "taro@example.com");
  expect(await allowEmailSend("reserve", "taro@example.com")).toBe(true);
});

it("アドレスや操作を変えても、同じ IP からは合わせて 5 回まで", async () => {
  for (let i = 0; i < 5; i++) expect(await allowEmailSend("reserve", `u${i}@example.com`)).toBe(true);
  expect(await allowEmailSend("contact", "other@example.com")).toBe(false);
});

it("回数を数えられないときは、ログに出して通す", async () => {
  const log = jest.spyOn(console, "error").mockImplementation(() => {});
  bind({ EMAIL_SEND_LIMITER: { limit: jest.fn().mockRejectedValue(new Error("down")) }, IP_SEND_LIMITER: limiter(5) });
  expect(await allowEmailSend("contact", "taro@example.com")).toBe(true);
  expect(log).toHaveBeenCalled();
});
