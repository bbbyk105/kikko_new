import type { SpaceRateTable as SpaceRateTableData } from "@/app/data/site";

interface SpaceRateTableProps {
  table: SpaceRateTableData;
}

const th = "py-2.5 px-1.5 sm:px-3 font-medium text-[11px] sm:text-[12px] tracking-[0.02em] sm:tracking-[0.04em] whitespace-nowrap";
const td = "py-3 px-1.5 sm:px-3 text-right tabular-nums whitespace-nowrap";

/**
 * スペース利用の料金表。
 * 列は「有料会員（1時間・1日）／無料会員（1時間・1日）」、行は「無償・有償」のグループごとに人数などを並べる。
 * 有料会員の列を少し濃くして、会員の価格が目に入りやすくする。
 */
export default function SpaceRateTable({ table }: SpaceRateTableProps) {
  const headingId = `space-rate-${table.id}`;
  return (
    <div className="mb-12">
      <h3 id={headingId} className="text-[15px] font-medium tracking-[0.02em] text-[#2C2C2C] mb-2">
        {table.title}
      </h3>
      {table.caption && <p className="text-[13px] leading-relaxed text-[#6B6B6B] mb-4">{table.caption}</p>}
      <div className="overflow-x-auto">
        <table aria-labelledby={headingId} className="w-full min-w-[340px] border-collapse text-[12px] sm:text-[13px]">
          <thead>
            <tr className="text-[#2C2C2C]">
              <th rowSpan={2} scope="col" className={`${th} pl-0 text-left align-bottom text-[#6B6B6B] border-b border-[#2C2C2C]`}>
                区分
              </th>
              <th colSpan={2} scope="colgroup" className={`${th} text-center bg-[#EEF0EC]`}>
                有料会員
                <span className="block text-[11px] font-normal text-[#5C6B5C]">会員プランの方</span>
              </th>
              <th colSpan={2} scope="colgroup" className={`${th} text-center text-[#6B6B6B]`}>
                無料会員
                <span className="block text-[11px] font-normal text-[#9A9A9A]">スポット・一般の方</span>
              </th>
            </tr>
            <tr className="border-b border-[#2C2C2C] text-[#6B6B6B]">
              <th scope="col" className={`${th} text-right bg-[#EEF0EC]`}>1時間</th>
              <th scope="col" className={`${th} text-right bg-[#EEF0EC]`}>1日</th>
              <th scope="col" className={`${th} text-right`}>1時間</th>
              <th scope="col" className={`${th} text-right`}>1日</th>
            </tr>
          </thead>
          {table.groups.map((group) => (
            <tbody key={group.label}>
              <tr>
                <th
                  colSpan={5}
                  scope="rowgroup"
                  className="pt-4 pb-1.5 text-left text-[12px] font-medium tracking-[0.08em] text-[#5C6B5C]"
                >
                  {group.label}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-b border-[#E5E4DF]">
                  <th scope="row" className="py-3 pr-1.5 sm:pr-3 text-left font-normal text-[#2C2C2C] whitespace-nowrap">
                    <span className="sr-only">{group.label}・</span>
                    {row.label}
                  </th>
                  <td className={`${td} bg-[#F5F6F3] text-[#2C2C2C]`}>{row.paid.hour}</td>
                  <td className={`${td} bg-[#F5F6F3] text-[#2C2C2C]`}>{row.paid.day}</td>
                  <td className={`${td} text-[#6B6B6B]`}>{row.free.hour}</td>
                  <td className={`${td} text-[#6B6B6B]`}>{row.free.day}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  );
}
