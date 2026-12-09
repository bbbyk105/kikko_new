import { Check, Minus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MembershipPlan } from "@/app/data/site";

interface MembershipPlansProps {
  plans: MembershipPlan[];
}

/** カード内の小見出し（利用料金・入会金など） */
function RowLabel({ children }: { children: React.ReactNode }) {
  return <dt className="text-[11px] tracking-[0.12em] text-[#9A9A9A] mb-1.5">{children}</dt>;
}

/**
 * 特典・追加料金の1行。
 * yes: 使える / no: 対象外（薄く表示） / none: 設定なし（良し悪しではないので記号は「−」）
 */
function Benefit({ status, label, value }: { status: "yes" | "no" | "none"; label: string; value: string }) {
  const Icon = status === "yes" ? Check : status === "no" ? X : Minus;
  const included = status !== "no";
  return (
    <li className={cn("flex items-start gap-2.5 text-[13px]", included ? "text-[#2C2C2C]" : "text-[#B0B0B0]")}>
      <Icon
        className={cn(
          "w-3.5 h-3.5 mt-1 flex-shrink-0",
          status === "yes" ? "text-[#5C6B5C]" : status === "no" ? "text-[#D0D0D0]" : "text-[#9A9A9A]",
        )}
        aria-hidden="true"
      />
      <span>
        <span className="block">{label}</span>
        <span className={cn("block text-[12px]", included ? "text-[#6B6B6B]" : "text-[#B0B0B0]")}>{value}</span>
      </span>
    </li>
  );
}

/**
 * 会員プラン・スポットの比較カード（店頭の料金表「PRICE」）。
 * 親の grid と subgrid で「名前 / 料金 / 入会金 / 利用時間 / 特典」の行をカード間で揃え、
 * 横に並んだときに表のように比べられるようにする。
 */
export default function MembershipPlans({ plans }: MembershipPlansProps) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {plans.map((plan) => {
        const isSpot = plan.id === "spot";
        return (
          <li
            key={plan.id}
            className={cn(
              "grid grid-rows-subgrid row-span-5 gap-0 border p-6",
              isSpot ? "border-dashed border-[#C8C7C2] bg-[#FAFAF8]" : "border-[#E5E4DF] bg-white",
            )}
          >
            {/* 名前 */}
            <div className="pb-5">
              <p className="text-[11px] tracking-[0.12em] text-[#5C6B5C] mb-2">
                {isSpot ? "入会なし" : "月額プラン"}
              </p>
              <h3 className="font-[var(--font-cormorant)] text-[1.75rem] leading-none text-[#2C2C2C] mb-2">
                {plan.name}
              </h3>
              <p className="text-[12px] text-[#6B6B6B]">{plan.summary}</p>
            </div>

            {/* 利用料金 */}
            <dl className="border-t border-[#E5E4DF] py-4">
              <RowLabel>利用料金</RowLabel>
              <dd className="space-y-1">
                {plan.prices.map((p) => (
                  <p key={`${p.label ?? ""}${p.unit}`} className="flex flex-wrap items-baseline gap-x-1.5">
                    {p.label && <span className="text-[12px] text-[#6B6B6B]">{p.label}</span>}
                    <span className="text-[1.5rem] leading-tight tracking-tight text-[#2C2C2C]">{p.price}</span>
                    <span className="text-[12px] text-[#9A9A9A]">{p.unit}</span>
                  </p>
                ))}
              </dd>
            </dl>

            {/* 入会金 */}
            <dl className="border-t border-[#E5E4DF] py-4">
              <RowLabel>入会金</RowLabel>
              <dd className="space-y-0.5 text-[14px] text-[#2C2C2C]">
                {plan.entryFee.map((fee) => (
                  <p key={fee.label ?? fee.price}>
                    {fee.label && <span className="text-[12px] text-[#6B6B6B] mr-1.5">{fee.label}</span>}
                    {fee.price}
                  </p>
                ))}
              </dd>
            </dl>

            {/* 利用時間 */}
            <dl className="border-t border-[#E5E4DF] py-4">
              <RowLabel>利用時間</RowLabel>
              <dd className="space-y-0.5 text-[13px] text-[#2C2C2C]">
                {plan.hours.map((h) => (
                  <p key={h.days}>
                    <span className="inline-block w-9 text-[12px] text-[#6B6B6B]">{h.days}</span>
                    {h.time}
                  </p>
                ))}
              </dd>
            </dl>

            {/* 特典 */}
            <div className="border-t border-[#E5E4DF] pt-4">
              <p className="text-[11px] tracking-[0.12em] text-[#9A9A9A] mb-2.5">特典・追加料金</p>
              <ul className="space-y-2.5">
                <Benefit
                  status={plan.overtime ? "yes" : "none"}
                  label="時間外利用"
                  value={plan.overtime ?? "なし"}
                />
                <Benefit
                  status={plan.guests ? "yes" : "no"}
                  label="来客利用"
                  value={plan.guests ? "3名まで2時間無料" : "対象外"}
                />
                <Benefit
                  status={plan.memberRate ? "yes" : "no"}
                  label="有料スペース"
                  value={plan.memberRate ? "半額（有料会員価格）" : "通常（無料会員価格）"}
                />
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
