import type { Metadata } from "next";
import PageHero from "@/app/components/section/PageHero";
import BottomCTA from "@/app/components/section/BottomCTA";
import PricingNotes from "@/app/components/pricing/PricingNotes";
import { BulletList } from "@/app/components/ui/bullet-list";
import { brandWithReading, pricingPageData, primaryActions, type PriceTable } from "@/app/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/pricing",
  "料金（スペース利用・会員オプション）",
  `富士市吉原の${brandWithReading}の料金。コワーキング等のスペース利用、住所利用・登記利用・ポスト利用の会員オプション、レンタルオフィス契約の条件をご案内します。価格はすべて税込表示です。`,
);

/** 区分 / 有料会員 / 無料会員 の3列表 */
function PriceTableBlock({ table }: { table: PriceTable }) {
  return (
    <div className="mb-12">
      <h3 className="text-[15px] font-medium tracking-[0.02em] text-[#2C2C2C] mb-2">{table.title}</h3>
      {table.caption && (
        <p className="text-[13px] leading-relaxed text-[#6B6B6B] mb-4">{table.caption}</p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-[13px]">
          <thead>
            <tr className="border-b border-[#2C2C2C]">
              <th className="py-3 pr-4 text-left font-medium tracking-[0.04em] text-[#6B6B6B]">区分</th>
              <th className="py-3 px-4 text-left font-medium tracking-[0.04em] text-[#2C2C2C]">有料会員</th>
              <th className="py-3 pl-4 text-left font-medium tracking-[0.04em] text-[#6B6B6B]">無料会員</th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.label} className="border-b border-[#E5E4DF]">
                <th scope="row" className="py-3 pr-4 text-left font-normal align-top text-[#2C2C2C] whitespace-nowrap">
                  {row.label}
                </th>
                <td className="py-3 px-4 align-top text-[#2C2C2C] leading-relaxed">{row.paid}</td>
                <td className="py-3 pl-4 align-top text-[#6B6B6B] leading-relaxed">{row.free}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.notes && table.notes.length > 0 && (
        <ul className="mt-4 space-y-1.5">
          {table.notes.map((note) => (
            <li key={note} className="text-[12px] leading-relaxed text-[#9A9A9A]">
              ※ {note}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function PricingPage() {
  const { intro, memberOptions, spacePricing, usageNotes, contractNotes, cancelNotes } = pricingPageData;

  return (
    <>
      <PageHero
        title={intro.title}
        titleJa={intro.titleJa}
        description={intro.description}
        breadcrumbs={[{ name: "Pricing", href: "/pricing", structuredName: "料金" }]}
      />

      {/* Intro */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <p className="max-w-3xl text-[#6B6B6B] leading-relaxed">{intro.lead}</p>
        </div>
      </section>

      {/* 会員オプション */}
      <section className="py-16 lg:py-20 bg-[#F7F6F3]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-xl tracking-[0.02em] text-[#2C2C2C] mb-4">{memberOptions.title}</h2>
            <p className="text-[14px] leading-relaxed text-[#6B6B6B] mb-8">{memberOptions.lead}</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-[#2C2C2C]">
                    <th className="py-3 pr-4 text-left font-medium tracking-[0.04em] text-[#2C2C2C]">オプション</th>
                    <th className="py-3 px-4 text-left font-medium tracking-[0.04em] text-[#2C2C2C]">月額（税込）</th>
                    <th className="py-3 pl-4 text-left font-medium tracking-[0.04em] text-[#6B6B6B]">内容</th>
                  </tr>
                </thead>
                <tbody>
                  {memberOptions.rows.map((row) => (
                    <tr key={row.option} className="border-b border-[#E5E4DF]">
                      <th scope="row" className="py-3 pr-4 text-left font-normal align-top text-[#2C2C2C] whitespace-nowrap">
                        {row.option}
                      </th>
                      <td className="py-3 px-4 align-top text-[#2C2C2C] whitespace-nowrap">{row.price}</td>
                      <td className="py-3 pl-4 align-top text-[#6B6B6B] leading-relaxed">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {memberOptions.notes.length > 0 && (
              <ul className="mt-6 space-y-1.5">
                {memberOptions.notes.map((note) => (
                  <li key={note} className="text-[12px] leading-relaxed text-[#9A9A9A]">
                    ※ {note}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* スペース利用 */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-xl tracking-[0.02em] text-[#2C2C2C] mb-4">{spacePricing.title}</h2>
            <p className="text-[14px] leading-relaxed text-[#6B6B6B] mb-10">{spacePricing.lead}</p>
            {spacePricing.tables.map((table) => (
              <PriceTableBlock key={table.title} table={table} />
            ))}
            {spacePricing.notes.length > 0 && (
              <ul className="space-y-1.5">
                {spacePricing.notes.map((note) => (
                  <li key={note} className="text-[12px] leading-relaxed text-[#9A9A9A]">
                    ※ {note}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* ご利用にあたって */}
      <PricingNotes notes={usageNotes} />

      {/* 契約条件・退会／キャンセル */}
      <section className="pb-20 lg:pb-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="max-w-3xl space-y-14">
            <div>
              <h2 className="text-sm tracking-wider text-[#6B6B6B] mb-6">
                契約条件について（レンタルオフィス契約書）
              </h2>
              <BulletList items={contractNotes} />
            </div>
            <div>
              <h2 className="text-sm tracking-wider text-[#6B6B6B] mb-6">退会・キャンセル手続きについて</h2>
              <BulletList items={cancelNotes} />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <BottomCTA
        title="利用のしかたに合わせてご案内します。"
        description="ご不明な点がございましたら、お気軽にお問い合わせください。"
        primaryButton={{ text: primaryActions.reserve.label, href: primaryActions.reserve.href }}
        secondaryButton={{ text: primaryActions.contact.label, href: primaryActions.contact.href }}
      />
    </>
  );
}
