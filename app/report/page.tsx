import Link from "next/link";
import Image from "next/image";
import { PROPOSALS, TOTAL_BACKLOG } from "@/lib/proposals";
import {
  byField,
  linkFrequency,
  repeatedIssues,
  reflectionRate,
  linkedCount,
  won,
} from "@/lib/format";
import { visualAssets } from "@/lib/visualAssets";
import { HBar } from "@/components/Charts";
import { FieldBadge, StatusBadge } from "@/components/ui";
import { FileText } from "lucide-react";

export const metadata = {
  title: "분기 정책보고서 · 평택 시민제안 정책추적",
};

export default function ReportPage() {
  const total = PROPOSALS.length;
  const unmet = PROPOSALS.filter((p) => p.status === "미반영" || p.status === "장기검토");
  const reasonOf = (s: string) =>
    s === "미반영" ? "부지·예산 한계 또는 시 권한 외 사항" : "중장기 과제로 분류, 차기 분기 재검토";
  const reportCover = visualAssets.quarterlyReportCover;

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      {/* 표지 */}
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 px-7 py-9 text-white">
          <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                <FileText size={13} /> 분기 정책보고서
              </span>
              <h1 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                2026년 2분기 시민제안 정책보고서
              </h1>
              <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-brand-100">
                ‘의회에 바란다’에 접수된 시민 제안을 분야·처리결과·의정연계로 집계한 분기 공개 보고서
                예시입니다. 실제 운영 시 매 분기 의회 홈페이지에 발간되어 의정활동의 근거자료로
                활용됩니다.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/20 shadow-2xl shadow-brand-900/20">
              <Image
                src={reportCover.src}
                alt={reportCover.alt}
                width={reportCover.width}
                height={reportCover.height}
                sizes="(max-width: 1024px) 100vw, 450px"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 divide-x divide-slate-100 border-t border-slate-100 sm:grid-cols-4">
          {[
            { v: won(TOTAL_BACKLOG), u: "건", l: "누적 시민 목소리" },
            { v: `${total}`, u: "건", l: "분기 추적 등록(시범)" },
            { v: `${linkedCount()}`, u: "건", l: "의정활동 연계" },
            { v: `${reflectionRate()}`, u: "%", l: "반영·일부반영률" },
          ].map((k) => (
            <div key={k.l} className="px-5 py-5">
              <p className="tnum text-2xl font-extrabold text-brand-700">
                {k.v}
                <span className="ml-0.5 text-sm font-bold text-slate-400">{k.u}</span>
              </p>
              <p className="mt-0.5 text-[12px] text-slate-500">{k.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 분야별 / 의정연계 */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="mb-1 text-sm font-bold text-brand-800">분야별 접수 현황</h2>
          <p className="mb-3 text-[12px] text-slate-400">어느 분야의 시민 수요가 큰가</p>
          <HBar data={byField().sort((a, b) => b.value - a.value)} />
        </div>
        <div className="card p-6">
          <h2 className="mb-1 text-sm font-bold text-brand-800">의정활동 연계 빈도</h2>
          <p className="mb-3 text-[12px] text-slate-400">시민 제안이 어떤 의회 권한으로 연결됐나</p>
          <HBar data={linkFrequency()} color="#5cae6b" />
        </div>
      </div>

      {/* 반복현안 */}
      <div className="mt-5 card p-6">
        <h2 className="mb-1 text-sm font-bold text-brand-800">반복현안 TOP</h2>
        <p className="mb-4 text-[12px] text-slate-400">
          반복 제기되는 의제는 개별 민원이 아니라 지역사회 현안으로 다뤄야 합니다
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {repeatedIssues().map((it, i) => (
            <div
              key={it.name}
              className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3"
            >
              <span className="tnum text-lg font-black text-brand-300">{i + 1}</span>
              <span className="flex-1 text-sm font-bold text-slate-700">{it.name}</span>
              <span className="tnum rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-brand-600 ring-1 ring-brand-100">
                {it.value}건
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 미반영·장기검토 사유 공개 */}
      <div className="mt-5 card p-6">
        <h2 className="mb-1 text-sm font-bold text-brand-800">미반영·장기검토 사유 공개</h2>
        <p className="mb-4 text-[12px] text-slate-400">
          반영되지 못한 제안도 사유를 투명하게 공개합니다
        </p>
        <div className="overflow-hidden rounded-xl ring-1 ring-slate-100">
          <table className="w-full text-left text-[13px]">
            <thead className="bg-slate-50 text-[12px] font-bold text-slate-500">
              <tr>
                <th className="px-4 py-2.5">제안</th>
                <th className="px-4 py-2.5">분야</th>
                <th className="px-4 py-2.5">결과</th>
                <th className="hidden px-4 py-2.5 sm:table-cell">사유</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {unmet.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <Link href={`/proposals/${p.id}`} className="font-semibold text-slate-700 hover:text-brand-700">
                      {p.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <FieldBadge field={p.field} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="hidden px-4 py-3 text-slate-500 sm:table-cell">{reasonOf(p.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-6 text-center text-[12px] text-slate-400">
        본 보고서는 운영 모델 시연을 위한 예시 집계입니다.
      </p>
    </div>
  );
}
