import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { PROPOSALS, STAGES, stageIndex } from "@/lib/proposals";
import type { TimelineStep } from "@/lib/proposals";
import { stageColorOf, linkLabel } from "@/lib/format";
import { visualAssets } from "@/lib/visualAssets";
import { FieldBadge, StatusBadge, OriginTag } from "@/components/ui";
import { ArrowLeft, Eye, MapPin, CalendarDays, CheckCircle2, Circle } from "lucide-react";

export function generateStaticParams() {
  return PROPOSALS.map((p) => ({ id: p.id }));
}

export default async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = PROPOSALS.find((x) => x.id === id);
  if (!p) notFound();

  const cur = stageIndex(p.stage);
  // 타임라인이 없으면 현재 단계까지 기본 생성
  const timeline: TimelineStep[] =
    p.timeline ??
    STAGES.slice(0, cur + 1).map((s) => ({ stage: s, date: p.date, note: "" }));
  const detailVisual = visualAssets.detailTrackingPanel;

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <Link
        href="/proposals"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-brand-600"
      >
        <ArrowLeft size={16} /> 제안 탐색으로
      </Link>

      {/* 헤더 */}
      <div className="card mt-4 overflow-hidden">
        <div className="h-1.5 w-full" style={{ background: stageColorOf(p.stage) }} />
        <div className="p-6 sm:p-7">
          <div className="mb-3 flex flex-wrap items-center gap-1.5">
            <FieldBadge field={p.field} />
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
              {p.region}
            </span>
            <OriginTag origin={p.origin} />
          </div>
          <h1 className="text-xl font-extrabold leading-snug tracking-tight text-brand-900 sm:text-2xl">
            {p.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={15} /> 접수 {p.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} /> {p.region}
            </span>
            <span className="inline-flex items-center gap-1.5 tnum">
              <Eye size={15} /> 조회 {p.views.toLocaleString()}
            </span>
            <span className="tnum text-slate-400">게시번호 {p.no}</span>
            <span className="ml-auto">
              <StatusBadge status={p.status} />
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* 본문 + 타임라인 */}
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="mb-2 text-sm font-bold text-brand-800">현황 및 요지</h2>
            <p className="text-[15px] leading-relaxed text-slate-700">{p.summary}</p>
          </section>

          <section className="card p-6">
            <h2 className="mb-1 text-sm font-bold text-brand-800">처리단계 추적</h2>
            <p className="mb-5 text-[12px] text-slate-400">
              접수부터 사후점검까지 7단계 — 시민에게 공개되는 처리 경로
            </p>
            <ol className="relative space-y-0">
              {STAGES.map((s, i) => {
                const done = i <= cur;
                const step = timeline.find((t) => t.stage === s);
                const color = stageColorOf(p.stage);
                return (
                  <li key={s} className="flex gap-3.5 pb-5 last:pb-0">
                    <div className="flex flex-col items-center">
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                        style={{
                          background: done ? color : "#eef0f5",
                          color: done ? "#fff" : "#c3c8d4",
                        }}
                      >
                        {done ? <CheckCircle2 size={15} /> : <Circle size={11} />}
                      </span>
                      {i < STAGES.length - 1 && (
                        <span
                          className="mt-1 w-0.5 flex-1"
                          style={{ background: i < cur ? color : "#eef0f5", minHeight: 18 }}
                        />
                      )}
                    </div>
                    <div className={`flex-1 ${done ? "" : "opacity-50"}`}>
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-slate-700">{s}</p>
                        {step?.date && i <= cur && (
                          <span className="tnum text-[11px] text-slate-400">{step.date}</span>
                        )}
                      </div>
                      {step?.note && <p className="mt-0.5 text-[13px] text-slate-500">{step.note}</p>}
                      {i === cur && (
                        <span className="mt-1 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-600">
                          현재 단계
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        {/* 사이드: 의정연계 */}
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="mb-1 text-sm font-bold text-brand-800">의정활동 연계</h2>
            <p className="mb-4 text-[12px] text-slate-400">
              이 제안이 연결되는 의회 권한
            </p>
            {p.links.length > 0 ? (
              <div className="space-y-2.5">
                {p.links.map((l) => (
                  <div
                    key={l}
                    className="flex items-center gap-2.5 rounded-xl bg-brand-50/60 px-3.5 py-2.5 ring-1 ring-brand-100"
                  >
                    <span className="h-2 w-2 rounded-full bg-brand-500" />
                    <span className="text-sm font-semibold text-brand-800">{linkLabel[l]}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-xl bg-slate-50 px-3.5 py-3 text-[13px] text-slate-400">
                아직 의정활동 연계 태그가 부여되지 않았습니다. 분류·검토 단계에서 지정됩니다.
              </p>
            )}
          </section>

          <section className="card bg-gradient-to-b from-brand-600 to-brand-700 p-6 text-white">
            <h2 className="text-sm font-bold">왜 추적이 중요한가</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-brand-100">
              현행 게시판이라면 이 제안은 답변 한 번으로 종료됩니다. PT-Track은 이후의 검토·협의·
              의정반영·결과까지 공개해, 시민의 한 줄이 정책이 되는 과정을 끝까지 따라갑니다.
            </p>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/20">
              <Image
                src={detailVisual.src}
                alt={detailVisual.alt}
                width={detailVisual.width}
                height={detailVisual.height}
                sizes="(max-width: 1024px) 100vw, 320px"
                className="h-auto w-full"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
