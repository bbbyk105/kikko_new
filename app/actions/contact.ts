"use server";

import { siteConfig } from "@/app/data/site";
import { customerCopyEnabled, customerReplyTo, notificationFrom } from "@/lib/email/config";
import { sendResendEmail } from "@/lib/email/resend";
import { allowEmailSend, EMAIL_SEND_LIMIT_ERROR } from "@/lib/rate-limit";
import { verifyHuman } from "@/lib/turnstile";
import {
  contactSchema,
  inquiryTypeLabel,
  type ContactInput,
} from "@/lib/validation/contact";

export type ContactResult =
  | { success: true }
  | { success: false; error: string };

/**
 * 管理者向け通知の宛先（DBは使わずメールのみ）。
 * CONTACT_EMAIL_TO と RESERVATION_EMAIL_TO の両方があれば両方に送る（カンマ区切りも可）。
 * どちらも無いときはサイトの問い合わせメール。
 */
function notifyToRecipients(): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  const add = (raw: string | undefined) => {
    if (!raw?.trim()) return;
    for (const part of raw.split(/[,;]+/)) {
      const e = part.trim();
      const key = e.toLowerCase();
      if (e && !seen.has(key)) {
        seen.add(key);
        out.push(e);
      }
    }
  };
  add(process.env.CONTACT_EMAIL_TO);
  add(process.env.RESERVATION_EMAIL_TO);
  if (out.length > 0) return out;
  add(siteConfig.email);
  return out;
}

async function sendCustomerContactConfirmation(data: {
  name: string;
  email: string;
  phone?: string;
  inquiryType: string;
  message: string;
}) {
  if (!customerCopyEnabled()) {
    return;
  }

  const from = notificationFrom();
  if (!from) {
    return;
  }

  const typeLabel = inquiryTypeLabel(data.inquiryType);
  const subject = `【お問い合わせを受け付けました】${siteConfig.name}`;

  const lines = [
    `${data.name} 様`,
    "",
    "お問い合わせありがとうございます。以下の内容で承りました。",
    "担当者より順次ご連絡いたします。",
    "",
    "────────────────────────",
    `種別: ${typeLabel}`,
    `お名前: ${data.name}`,
    `メール: ${data.email}`,
    `電話番号: ${data.phone?.trim() || "（未入力）"}`,
    "",
    "お問い合わせ内容:",
    data.message,
    "────────────────────────",
    "",
    siteConfig.officialName,
    siteConfig.address.full,
    `TEL ${siteConfig.phone}`,
    siteConfig.email,
  ];

  const result = await sendResendEmail({
    from,
    to: data.email,
    subject,
    text: lines.join("\n"),
    replyTo: customerReplyTo(),
    tags: [
      { name: "type", value: "contact" },
      { name: "recipient", value: "customer" },
      { name: "inquiry", value: data.inquiryType },
    ],
  });

  if (!result.ok && result.reason === "api_error") {
    console.error(
      "Failed to send contact confirmation to customer:",
      result.message,
    );
  }
}

export async function submitContactInquiry(
  input: ContactInput,
  humanToken?: string | null,
): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return {
      success: false,
      error: first?.message ?? "入力内容を確認してください。",
    };
  }

  const human = await verifyHuman(humanToken, "contact");
  if (!human.ok) return { success: false, error: human.error };

  const data = parsed.data;
  const from = notificationFrom();
  if (!from) {
    return {
      success: false,
      error: "メール送信が設定されていません。管理者にお問い合わせください。",
    };
  }

  // 控えのメールは入力されたアドレスへ送るので、他人宛に続けて送りつけられないようにする
  if (!(await allowEmailSend("contact", data.email))) {
    return { success: false, error: EMAIL_SEND_LIMIT_ERROR };
  }

  const typeLabel = inquiryTypeLabel(data.inquiryType);
  const receivedAt = new Date().toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo",
  });

  const lines = [
    "Webサイトのお問い合わせフォームから送信がありました。",
    "",
    `受付日時: ${receivedAt}`,
    "",
    `お名前: ${data.name}`,
    `メール: ${data.email}`,
    `電話番号: ${data.phone?.trim() || "（未入力）"}`,
    `種別: ${typeLabel}`,
    "",
    "お問い合わせ内容:",
    data.message,
  ];

  const result = await sendResendEmail({
    from,
    to: notifyToRecipients(),
    subject: `【お問い合わせ】${siteConfig.name} ${data.name} 様`,
    text: lines.join("\n"),
    replyTo: data.email,
    tags: [
      { name: "type", value: "contact" },
      { name: "recipient", value: "admin" },
      { name: "inquiry", value: data.inquiryType },
    ],
  });

  if (!result.ok) {
    if (result.reason === "missing_api_key") {
      return {
        success: false,
        error: "メール送信が設定されていません。管理者にお問い合わせください。",
      };
    }
    return {
      success: false,
      error: "送信に失敗しました。しばらく経ってからお試しください。",
    };
  }

  await sendCustomerContactConfirmation(data);

  return { success: true };
}
