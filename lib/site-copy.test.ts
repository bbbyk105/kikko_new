import { faqItems, pricingPageData, pricingPlans, reserveData, spaceDetails } from "@/app/data/site";
import { homeStructuredData } from "@/lib/structured-data";

const publicCopy = JSON.stringify({ faqItems, pricingPageData, pricingPlans, reserveData, spaceDetails });

describe("公開ページの文言", () => {
  it("書類を見比べた社内向けのメモを載せない", () => {
    expect(publicCopy).not.toMatch(/明記がない|記載がありません|各書類|利用規約兼同意書/);
  });

  it("スペース利用の最低料金は、有料会員と無料会員の両方を並べて出す", () => {
    const space = pricingPlans.find((plan) => plan.id === "space");
    const card = JSON.stringify(space);
    expect(space?.unit).toContain("有料会員");
    expect(card).toContain("無料会員は330円");

    const price = spaceDetails.coworking.facts.find((fact) => fact.label === "料金")?.value;
    expect(price).toContain("有料会員 165円");
    expect(price).toContain("無料会員 330円");

    const business = JSON.stringify(homeStructuredData());
    expect(business).toContain("有料会員 165円");
    expect(business).toContain("無料会員 330円");
  });

  it("予約の種別は、説明で違いが分かる（コワーキングを定期利用と書かない）", () => {
    const type = (value: string) => reserveData.types.find((t) => t.value === value);
    expect(type("coworking")?.description).not.toContain("定期利用");
    expect(type("visitor")?.description).toContain("展示");
  });
});
