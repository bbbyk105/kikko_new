import { inquiryTypeLabel, validateContact } from "@/lib/validation/contact";

const valid = {
  name: " 山田 太郎 ",
  email: " taro@example.com ",
  phone: undefined,
  inquiryType: "general",
  message: " 見学したいです ",
};

describe("validateContact", () => {
  it("正しい入力は前後の空白を除いて通す", () => {
    const result = validateContact(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("山田 太郎");
      expect(result.data.email).toBe("taro@example.com");
      expect(result.data.message).toBe("見学したいです");
    }
  });

  it("未入力の項目ごとにメッセージを返す", () => {
    const result = validateContact({ name: "", email: "", inquiryType: "", message: " " });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toEqual({
        name: "お名前を入力してください",
        email: "メールアドレスを入力してください",
        inquiryType: "お問い合わせ種別を選択してください",
        message: "お問い合わせ内容を入力してください",
      });
    }
  });

  it("メールの形式が不正なら形式エラー", () => {
    const result = validateContact({ ...valid, email: "taro@" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.email).toBe("正しいメールアドレスを入力してください");
    }
  });

  // 控えのメールにそのまま載るので、予約フォームと同じ長さで止める
  it("長すぎる入力は項目ごとにメッセージを返す", () => {
    const result = validateContact({
      ...valid,
      name: "あ".repeat(101),
      email: `${"a".repeat(250)}@example.com`,
      phone: "0".repeat(31),
      message: "あ".repeat(2001),
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toEqual({
        name: "お名前は100文字以内で入力してください",
        email: "メールアドレスが長すぎます",
        phone: "電話番号は30文字以内で入力してください",
        message: "お問い合わせ内容は2000文字以内で入力してください",
      });
    }
  });

  it("上限ちょうどは通す", () => {
    const result = validateContact({
      ...valid,
      name: "あ".repeat(100),
      phone: "0".repeat(30),
      message: "あ".repeat(2000),
    });
    expect(result.success).toBe(true);
  });
});

describe("inquiryTypeLabel", () => {
  it("種別の表示名、不明な値はそのまま", () => {
    expect(inquiryTypeLabel("corporate")).toBe("法人契約について");
    expect(inquiryTypeLabel("xxx")).toBe("xxx");
  });
});
