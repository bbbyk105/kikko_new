import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/app/components/section/PageHero";
import BottomCTA from "@/app/components/section/BottomCTA";
import PricingNotes from "@/app/components/pricing/PricingNotes";
import PricingGuide from "@/app/components/pricing/PricingGuide";
import MembershipPlans from "@/app/components/pricing/MembershipPlans";
import SpaceRateTable from "@/app/components/pricing/SpaceRateTable";
import { BulletList } from "@/app/components/ui/bullet-list";
import { brandWithReading, pricingPageData, primaryActions } from "@/app/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/pricing",
  "料金（会員プラン・スポット・スペース利用）",
  `富士市吉原の${brandWithReading}の料金。コワーキングの月額会員プラン（5,500円/月〜）とスポット（500円/3時間〜）、会議・イベントのスペース利用、住所・登記・ポストの会員オプション、レンタルオフィス契約をご案内します。価格はすべて税込です。`,
);

/** 区分ごとの見出し。目次（使い方から選ぶ）から飛んだときに固定ヘッダーで隠れないよう scroll-mt を付ける */
function BlockHeading({ id, label, title, lead }: { id: string; label: string; title: string; lead: string }) {
  return (
    <div className="max-w-3xl mb-10">
      <p className="text-xs tracking-[0.3em] text-[#6B6B6B] mb-3">{label}</p>
      <h2 id={id} className="scroll-mt-28 text-2xl tracking-[0.02em] text-[#2C2C2C] mb-4">
        {title}
      </h2>
      <p className="text-[14px] leading-relaxed text-[#6B6B6B]">{lead}</p>
    </div>
  );
}

/** ※ 付きの注記 */
function Notes({ notes, className }: { notes: string[]; className?: string }) {
  if (notes.length === 0) return null;
  return (
    <ul className={`space-y-1.5 ${className ?? ""}`}>
      {notes.map((note) => (
        <li key={note} className="text-[12px] leading-relaxed text-[#9A9A9A]">
          ※ {note}
        </li>
      ))}
    </ul>
  );
}

/** 用語の説明（dl） */
function Terms({ items }: { items: { term: string; description: string }[] }) {
  return (
    <dl className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-5">
      {items.map((item) => (
        <div key={item.term} className="border-l-2 border-[#5C6B5C]/40 pl-4">
          <dt className="text-[13px] text-[#2C2C2C] mb-1">{item.term}</dt>
          <dd className="text-[12px] leading-relaxed text-[#6B6B6B]">{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function PricingPage() {
  const { intro, guide, membership, memberOptions, spacePricing, usageNotes, contractNotes, contractCta, cancelNotes } =
    pricingPageData;
  const { marche } = spacePricing;

  return (
    <>
      <PageHero
        title={intro.title}
        titleJa={intro.titleJa}
        description={intro.description}
        breadcrumbs={[{ name: "Pricing", href: "/pricing", structuredName: "料金" }]}
      />

      {/* 使い方から選ぶ */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <p className="max-w-3xl text-[#6B6B6B] leading-relaxed mb-10">{intro.lead}</p>
          <PricingGuide items={guide} />
        </div>
      </section>

      {/* 会員プラン・スポット */}
      <section aria-labelledby="membership" className="py-16 lg:py-24 bg-[#F7F6F3]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <BlockHeading id="membership" label="MEMBERSHIP" title={membership.title} lead={membership.lead} />
          <MembershipPlans plans={membership.plans} />
          <div className="mt-10">
            <Terms items={membership.terms} />
          </div>
          <Notes notes={membership.notes} className="mt-8" />
        </div>
      </section>

      {/* 会員オプション */}
      <section aria-labelledby="options" className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <BlockHeading id="options" label="ADDRESS OPTIONS" title={memberOptions.title} lead={memberOptions.lead} />
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl">
            {memberOptions.rows.map((row) => (
              <li key={row.option} className="border border-[#E5E4DF] bg-[#FAFAF8] p-6">
                <h3 className="text-[15px] text-[#2C2C2C] mb-3">{row.option}</h3>
                <p className="flex items-baseline gap-1.5 mb-4">
                  <span className="text-[1.5rem] leading-none tracking-tight text-[#2C2C2C]">
                    {row.price}
                  </span>
                  <span className="text-[12px] text-[#9A9A9A]">/ 月</span>
                </p>
                <p className="text-[12px] leading-relaxed text-[#6B6B6B]">{row.note}</p>
              </li>
            ))}
          </ul>
          <Notes notes={memberOptions.notes} className="mt-6" />
        </div>
      </section>

      {/* スペース利用 */}
      <section aria-labelledby="space" className="py-16 lg:py-24 bg-[#F7F6F3]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <BlockHeading id="space" label="SPACE RENTAL" title={spacePricing.title} lead={spacePricing.lead} />
          <div className="mb-12">
            <Terms items={spacePricing.howToRead} />
          </div>
          <div className="max-w-3xl">
            {spacePricing.tables.map((table) => (
              <SpaceRateTable key={table.id} table={table} />
            ))}

            {/* マルシェ（月額のみ） */}
            <div className="mb-10">
              <h3 className="text-[15px] font-medium tracking-[0.02em] text-[#2C2C2C] mb-4">{marche.title}</h3>
              <dl className="grid grid-cols-2 border-y border-[#E5E4DF] text-[13px]">
                <div className="bg-[#F5F6F3] px-3 py-3">
                  <dt className="text-[12px] text-[#5C6B5C] mb-1">有料会員</dt>
                  <dd className="text-[#2C2C2C]">{marche.paid}</dd>
                </div>
                <div className="px-3 py-3">
                  <dt className="text-[12px] text-[#9A9A9A] mb-1">無料会員</dt>
                  <dd className="text-[#6B6B6B]">{marche.free}</dd>
                </div>
              </dl>
              <Notes notes={marche.notes} className="mt-4" />
            </div>

            <Notes notes={spacePricing.notes} />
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
              <h2 id="contract" className="scroll-mt-28 text-sm tracking-wider text-[#6B6B6B] mb-6">
                レンタルオフィス契約について（レンタルオフィス契約書）
              </h2>
              <BulletList items={contractNotes} />
              <Link
                href={contractCta.href}
                className="mt-8 inline-block border border-[#2C2C2C] px-6 py-3 text-[12px] tracking-[0.12em] text-[#2C2C2C] transition-colors hover:bg-[#2C2C2C] hover:text-[#FAFAF8]"
              >
                {contractCta.label}
              </Link>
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
        description="どのプランが合うか迷ったら、お気軽にお問い合わせください。"
        primaryButton={{ text: primaryActions.reserve.label, href: primaryActions.reserve.href }}
        secondaryButton={{ text: primaryActions.contact.label, href: primaryActions.contact.href }}
      />
    </>
  );
}
