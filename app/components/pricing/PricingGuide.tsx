import { ArrowDown } from "lucide-react";

interface PricingGuideProps {
  items: { href: string; question: string; answer: string; from: string }[];
}

/** 「使い方から選ぶ」。当てはまる使い方を押すと、その料金の区分へ移動する */
export default function PricingGuide({ items }: PricingGuideProps) {
  return (
    <nav aria-labelledby="pricing-guide-heading">
      <h2 id="pricing-guide-heading" className="text-sm tracking-wider text-[#6B6B6B] mb-6">
        使い方から選ぶ
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="group flex h-full flex-col justify-between gap-6 border border-[#E5E4DF] bg-white p-6 transition-colors hover:border-[#5C6B5C]"
            >
              <span>
                <span className="block text-[13px] text-[#6B6B6B] mb-2">{item.question}</span>
                <span className="block text-[17px] tracking-[0.02em] text-[#2C2C2C]">{item.answer}</span>
              </span>
              <span className="flex items-end justify-between">
                <span className="text-[13px] text-[#5C6B5C]">{item.from}</span>
                <ArrowDown
                  className="w-4 h-4 text-[#9A9A9A] transition-transform group-hover:translate-y-0.5 group-hover:text-[#5C6B5C]"
                  aria-hidden="true"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
