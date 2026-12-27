import { z } from "zod";
import { siteConfig } from "@/app/data/site";
import { parsePeopleCount, requiresPeople } from "@/lib/reserve-flow";

/** 人数の入力の誤り（無ければ null）。範囲はサーバーの検証（lib/validation/reservation.ts）と同じ */
function peopleError(text: string | undefined): string | null {
  if (!text?.trim()) return "人数を入力してください";
  const count = parsePeopleCount(text);
  if (count === null) return "人数を数字で入力してください（例: 30名）";
  if (count < 1) return "人数は1名以上で入力してください";
  const max = siteConfig.capacity.standing;
  return count > max ? `人数は${max}名以下で入力してください` : null;
}

/** Web の予約フォームの入力チェック（画面用） */
export const reserveFormSchema = z
  .object({
    name: z.string().min(1, "お名前を入力してください"),
    email: z.string().email("正しいメールアドレスを入力してください"),
    phone: z.string().optional(),
    type: z.string().min(1, "利用種別を選択してください"),
    numberOfPeople: z.string().optional(),
    message: z.string().min(1, "お問い合わせ内容を入力してください"),
  })
  .superRefine((value, ctx) => {
    // 人数の欄は、必須の種別でだけ画面に出る
    if (!requiresPeople(value.type)) return;
    const message = peopleError(value.numberOfPeople);
    if (message) ctx.addIssue({ code: "custom", path: ["numberOfPeople"], message });
  });

export type ReserveFormData = z.infer<typeof reserveFormSchema>;
