import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { headers } from "next/headers";

type RateLimiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

/** wrangler.jsonc の ratelimits。next dev では Cloudflare のバインディングがないので空 */
function limiters(): { EMAIL_SEND_LIMITER?: RateLimiter; IP_SEND_LIMITER?: RateLimiter } {
  try {
    return getCloudflareContext().env as unknown as ReturnType<typeof limiters>;
  } catch {
    return {};
  }
}

/** 回数制限を超えたときに画面に出す文言 */
export const EMAIL_SEND_LIMIT_ERROR =
  "短い時間に続けて送信されました。1分ほどおいてから、もう一度お試しください。";

/**
 * メール送信を伴う操作（ログイン用リンク・お問い合わせ・予約）の回数制限。
 * アドレスごとの枠は操作ごとに分け（続けて使った人の予約を断らない）、IP ごとの枠は三つで合わせて数える。
 * 第三者が他人のメールアドレス宛に連続で送りつけたり、送信枠を使い切ったりするのを防ぐ。
 */
export async function allowEmailSend(
  action: "login" | "contact" | "reserve",
  email: string,
): Promise<boolean> {
  const { EMAIL_SEND_LIMITER, IP_SEND_LIMITER } = limiters();
  if (process.env.NODE_ENV === "production" && (!EMAIL_SEND_LIMITER || !IP_SEND_LIMITER)) {
    // 制限なしで通してしまうので、設定漏れに気づけるようにする（wrangler.jsonc の ratelimits）
    console.error("allowEmailSend: 回数制限のバインディングが見つかりません");
  }
  const ip = (await headers()).get("cf-connecting-ip");
  try {
    const results = await Promise.all([
      EMAIL_SEND_LIMITER?.limit({ key: `${action}:${email.trim().toLowerCase()}` }),
      ip ? IP_SEND_LIMITER?.limit({ key: ip }) : undefined,
    ]);
    return results.every((result) => result?.success !== false);
  } catch (error) {
    // 数えられないだけで、予約やお問い合わせを断らない
    console.error("allowEmailSend: 回数を数えられませんでした", error);
    return true;
  }
}
