import Link from "next/link";
import Image from "next/image";
import { PROPOSALS, TOTAL_BACKLOG, SNAPSHOT_DATE } from "@/lib/proposals";
import type { Field, Status } from "@/lib/proposals";
import {
  byField,
  byStatus,
  stageFunnel,
  monthly,
  repeatedIssues,
  reflectionRate,
  linkedCount,
  won,
  fieldHex,
  statusMeta,
} from "@/lib/format";
import { visualAssets } from "@/lib/visualAssets";
import { FieldDonut, StatusDonut, StageFunnel, MonthlyTrend } from "@/components/Charts";
import { StatusBadge, FieldBadge, StageProgress, OriginTag } from "@/components/ui";
import { ArrowRight, FileSearch, Layers, GitBranch, Megaphone } from "lucide-react";

function Kpi({
  value,
  unit,
  label,
  sub,
  highlight,
}: {
  value: string;
  unit?: string;
  label: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`card min-w-0 p-5 ${highlight ? "ring-2 ring-brand-500/30" : ""}`}
    >
      <p className="text-[13px] font-semibold text-slate-500">{label}</p>
      <p className="mt-1.5 flex items-baseline gap-1">
        <span className={`tnum text-3xl font-extrabold tracking-tight ${highlight ? "text-brand-600" : "text-brand-900"}`}>
          {value}
        </span>
        {unit && <span className="text-sm font-bold text-slate-400">{unit}</span>}
      </p>
      <p className="mt-1 text-[12px] leading-snug text-slate-400">{sub}</p>
    </div>
  );
}

function Panel({
  title,
  desc,
  children,
}: {
  title: string;
  desc?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card p-5">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-brand-800">{title}</h3>
        {desc && <p className="mt-0.5 text-[12px] text-slate-400">{desc}</p>}
      </div>
      {children}
    </div>
  );
}

export default function Home() {
  const tracked = PROPOSALS.length;
  const linked = linkedCount();
  const rate = reflectionRate();
  const recent = [...PROPOSALS].slice(0, 6);
  const issues = repeatedIssues();
  const hero = visualAssets.heroPolicyFlow;
  const beforeAfter = visualAssets.beforeAfterBoard;
  const lifecycle = visualAssets.lifecycle7Steps;
  const issueMap = visualAssets.pyeongtaekIssueMap;

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-brand-900 bg-ink text-white">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(29,26,46,0.96)_0%,rgba(39,30,72,0.86)_36%,rgba(39,30,72,0.44)_66%,rgba(29,26,46,0.16)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/70 to-transparent" />
        <div className="relative mx-auto flex min-h-[560px] max-w-6xl items-center px-5 py-14 sm:min-h-[640px] sm:py-20">
          <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-xs font-bold text-brand-50 ring-1 ring-white/25 backdrop-blur">
            2026 평택시의회 정책 아이디어 공모 · 분야 ① 의정·시정 발전
          </span>
          <h1 className="mt-5 max-w-[calc(100vw-40px)] text-[1.9rem] font-black leading-[1.22] tracking-tight text-white sm:text-[2.7rem]">
            답변으로 끝나는 민원에서,
            <br />
            <span className="text-accent-300">
              정책으로 이어지는 <br className="sm:hidden" />
              제안으로
            </span>
          </h1>
          <p className="mt-5 max-w-[calc(100vw-40px)] text-[15px] leading-relaxed text-brand-50/90 sm:max-w-2xl sm:text-base">
            평택시의회 ‘의회에 바란다’에 쌓인 <b className="text-white">{won(TOTAL_BACKLOG)}건</b>의
            시민 목소리는 대부분 단순 답변으로 끝나고 사라집니다. <b>PT-Track</b>은 이 목소리를
            분야·지역·유형으로 분류하고, 처리단계를 공개하며, 조례·예산·행정사무감사 등{" "}
            <b className="text-accent-300">의정활동에 어떻게 반영됐는지</b> 추적·공개하는 평택형
            의정반영 대시보드입니다.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/proposals"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-5 py-3 text-sm font-bold text-ink shadow-lg shadow-accent-500/25 transition hover:bg-accent-400"
            >
              제안 추적 살펴보기 <ArrowRight size={16} />
            </Link>
            <Link
              href="/report"
              className="inline-flex items-center gap-2 rounded-xl bg-white/12 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/18"
            >
              분기 정책보고서 보기
            </Link>
          </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12">
        {/* KPI */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Kpi
            value={won(TOTAL_BACKLOG)}
            unit="건"
            label="‘의회에 바란다’ 누적"
            sub={`${SNAPSHOT_DATE} 기준 · 지금은 정책으로 집계되지 않는 자산`}
            highlight
          />
          <Kpi value={`${tracked}`} unit="건" label="정책추적 등록(시범)" sub="분류·처리단계·의정연계 부여 완료" />
          <Kpi value={`${linked}`} unit="건" label="의정활동 연계" sub="조례·예산·감사·시정질문 등 태그" />
          <Kpi value={`${rate}`} unit="%" label="반영·일부반영률" sub="추적 등록 제안 기준" />
        </div>

        {/* 핵심 메시지: 현행 vs 개선 */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
          <Image
            src={beforeAfter.src}
            alt={beforeAfter.alt}
            width={beforeAfter.width}
            height={beforeAfter.height}
            sizes="(max-width: 1024px) 100vw, 1152px"
            className="h-auto w-full"
          />
        </div>
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="card overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50/70 px-5 py-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">현행 구조</p>
              <p className="text-sm font-bold text-slate-600">의회에 바란다 (게시판)</p>
            </div>
            <ul className="space-y-3 p-5 text-sm text-slate-500">
              {[
                "글 올림 → 답변 → 종료. 그 다음이 보이지 않음",
                "처리상태·검토부서·반영여부 비공개",
                "제목·작성일 중심의 단순 게시판",
                "반복 민원이 개별 글로 흩어져 사장됨",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="card overflow-hidden ring-2 ring-brand-500/20">
            <div className="border-b border-brand-100 bg-brand-50/70 px-5 py-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-400">개선 모델</p>
              <p className="text-sm font-bold text-brand-700">PT-Track (의정반영 추적)</p>
            </div>
            <ul className="space-y-3 p-5 text-sm text-slate-600">
              {[
                "접수 → 분류 → 소관검토 → 집행부협의 → 의정연계 → 결과공개 → 사후점검",
                "7단계 처리상태를 시민에게 공개",
                "분야·지역·유형이 부여된 정책 데이터",
                "반복현안 자동 클러스터 → 분기 정책보고서",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 차별화 박스 — 심사 제외 방어 */}
        <div className="mt-6 rounded-2xl border border-brand-100 bg-gradient-to-r from-brand-50 to-white p-5 sm:p-6">
          <p className="text-sm font-bold text-brand-700">타 의회 시민참여 제도와 무엇이 다른가</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            서울·충남 등의 시민참여 게시판·신문고·의정모니터는 의견을 <b>‘접수’</b>하는 데 초점이
            있습니다. PT-Track은 접수가 아니라 <b className="text-brand-700">이미 쌓인 {won(TOTAL_BACKLOG)}건을
            정책 데이터로 전환하고, 의정활동 반영 경로를 공개·추적</b>하는 데 초점이 있습니다. 새
            플랫폼 신설이 아니라 기존 ‘의회에 바란다’의 고도화이므로 예산 부담이 작고, ‘정책 생애주기
            추적’이라는 점에서 단순 접수창구와 본질적으로 구분됩니다.
          </p>
        </div>

        {/* 차트 그리드 */}
        <div className="mt-12">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Live Snapshot</p>
              <h2 className="text-xl font-extrabold tracking-tight text-brand-900 sm:text-2xl">
                시민제안 현황 한눈에 보기
              </h2>
            </div>
            <Link href="/proposals" className="hidden items-center gap-1 text-sm font-bold text-brand-600 hover:text-brand-700 sm:inline-flex">
              전체 탐색 <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="분야별 제안 분포" desc="교통·도시개발·환경 등 12개 정책 분야로 자동 분류">
              <FieldDonut data={byField()} />
              <Legend items={byField().map((s) => s.name)} kind="field" />
            </Panel>
            <Panel title="처리단계 퍼널" desc="각 단계 이상 도달한 제안 수 — 어디서 멈추는지 가시화">
              <StageFunnel data={stageFunnel()} />
            </Panel>
            <Panel title="월별 접수 추이" desc="시민 제안의 시계열 흐름">
              <MonthlyTrend data={monthly()} />
            </Panel>
            <Panel title="처리 결과 분포" desc="반영·일부반영·검토중·장기검토·미반영">
              <StatusDonut data={byStatus()} />
              <Legend items={byStatus().map((s) => s.name)} kind="status" />
            </Panel>
          </div>
        </div>

        {/* 반복현안 + 최근 제안 */}
        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
          <Panel title="반복현안 클러스터" desc="동일 주제가 반복 제기되는 핵심 의제">
            <div className="mb-4 overflow-hidden rounded-xl border border-slate-100">
              <Image
                src={issueMap.src}
                alt={issueMap.alt}
                width={issueMap.width}
                height={issueMap.height}
                sizes="(max-width: 1024px) 100vw, 420px"
                className="h-auto w-full"
              />
            </div>
            <ul className="space-y-2.5">
              {issues.map((it, i) => (
                <li key={it.name} className="flex items-center gap-3">
                  <span className="tnum w-5 text-sm font-black text-brand-300">{i + 1}</span>
                  <span className="flex-1 text-sm font-semibold text-slate-700">{it.name}</span>
                  <span className="tnum rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-600">
                    {it.value}건
                  </span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="최근 시민 제안" desc="실제 ‘의회에 바란다’ 게시물 + 평택 현안 예시">
            <ul className="divide-y divide-slate-100">
              {recent.map((p) => (
                <li key={p.id} className="py-3 first:pt-0 last:pb-0">
                  <Link href={`/proposals/${p.id}`} className="group block">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-1.5">
                          <FieldBadge field={p.field} />
                          <OriginTag origin={p.origin} />
                        </div>
                        <p className="truncate text-sm font-semibold text-slate-800 group-hover:text-brand-700">
                          {p.title}
                        </p>
                        <div className="mt-2">
                          <StageProgress stage={p.stage} />
                        </div>
                      </div>
                      <StatusBadge status={p.status} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/proposals"
              className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              제안 전체 탐색 <ArrowRight size={15} />
            </Link>
          </Panel>
        </div>

        {/* 4단계 요약 */}
        <section className="mt-12">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-400">How it works</p>
            <h2 className="text-xl font-extrabold tracking-tight text-brand-900 sm:text-2xl">
              운영 모델 4단계
            </h2>
          </div>
          <div className="mb-5 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
            <Image
              src={lifecycle.src}
              alt={lifecycle.alt}
              width={lifecycle.width}
              height={lifecycle.height}
              sizes="(max-width: 1024px) 100vw, 1152px"
              className="h-auto w-full"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Layers, t: "1. 분류", d: "제안 작성 시 분야·지역·유형·긴급도 선택 → 정책 데이터화" },
              { icon: FileSearch, t: "2. 추적", d: "7단계 처리상태를 부여하고 시민에게 공개" },
              { icon: GitBranch, t: "3. 의정연계", d: "조례·예산·행정사무감사·시정질문 태그로 의회 권한과 연결" },
              { icon: Megaphone, t: "4. 공개", d: "분기 정책보고서로 반영·반복현안·미반영 사유 발간" },
            ].map((s) => (
              <div key={s.t} className="card p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <s.icon size={20} />
                </span>
                <p className="mt-3 text-sm font-bold text-brand-800">{s.t}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-500">{s.d}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// 인라인 범례
function Legend({ items, kind }: { items: string[]; kind: "field" | "status" }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5">
      {items.map((name) => (
        <span key={name} className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
          <span
            className="h-2.5 w-2.5 rounded-sm"
            style={{ background: kind === "field" ? fieldHex[name as Field] : statusMeta[name as Status]?.hex }}
          />
          {name}
        </span>
      ))}
    </div>
  );
}
