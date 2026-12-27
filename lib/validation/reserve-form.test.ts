import { siteConfig } from "@/app/data/site";
import { buildReservationInput } from "@/lib/reserve-flow";
import { reserveFormSchema } from "@/lib/validation/reserve-form";

const base = { name: "山田", email: "taro@example.com", phone: "", type: "private", message: "懇親会" };

function peopleError(numberOfPeople: string | undefined, type = "private") {
  const result = reserveFormSchema.safeParse({ ...base, type, numberOfPeople });
  return result.success ? null : result.error.issues.find((i) => i.path[0] === "numberOfPeople")?.message;
}
const sentPeople = (numberOfPeople: string) =>
  buildReservationInput(
    { ...base, numberOfPeople },
    { date: new Date(2026, 9, 1), time: undefined, mode: "private" },
  ).peopleCount;

describe("人数（貸切・イベントでは必須）", () => {
  it.each(["private", "event"])("%s で空欄なら止める", (type) => {
    expect(peopleError("", type)).toBe("人数を入力してください");
    expect(peopleError(undefined, type)).toBe("人数を入力してください");
  });

  it.each(["未定", "三十名", "20名と子ども5名", "-5", "1.5"])("「%s」は人数が決まらないので止める", (text) => {
    expect(peopleError(text)).toBe("人数を数字で入力してください（例: 30名）");
  });

  it("定員の範囲を外れたら止める", () => {
    expect(peopleError("0")).toBe("人数は1名以上で入力してください");
    expect(peopleError(String(siteConfig.capacity.standing))).toBeNull();
    expect(peopleError(String(siteConfig.capacity.standing + 1))).toBe(
      `人数は${siteConfig.capacity.standing}名以下で入力してください`,
    );
  });

  it.each(["30", "30名", " 30 人", "３０名", "約30名", "約３０名くらい"])("「%s」は30名として送る", (text) => {
    expect(peopleError(text)).toBeNull();
    expect(sentPeople(text)).toBe(30);
  });

  it("人数の欄が無い種別では、残っている値で止めない", () => {
    expect(peopleError("", "visitor")).toBeNull();
    expect(peopleError("未定", "visitor")).toBeNull();
  });

  it("ほかの項目が空でも、人数のエラーを一緒に出す", () => {
    const result = reserveFormSchema.safeParse({ ...base, name: "", email: "", message: "", numberOfPeople: "" });
    expect(result.error?.issues.map((i) => i.path[0])).toEqual(
      expect.arrayContaining(["name", "email", "message", "numberOfPeople"]),
    );
  });
});
