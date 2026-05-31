"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FIELDS, REGIONS } from "@/lib/proposals";
import type { Field, Region } from "@/lib/proposals";
import { visualAssets } from "@/lib/visualAssets";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

const TYPES = [
  "단순 민원",
  "조례 개선",
  "예산 반영",
  "행정사무감사 필요",
  "집행부 이송",
  "주민조례청구 안내",
];
const URGENCY = ["긴급", "보통", "장기검토"];
const DISCLOSURE = ["공개", "개인정보 비공개 후 공개", "비공개"];

// 분야 → 소관 상임위 매핑(예시)
const COMMITTEE: Partial<Record<Field, string>> = {
  교통: "산업건설위원회",
  도시개발: "산업건설위원회",
  산업: "산업건설위원회",
  평택항: "산업건설위원회",
  환경: "복지환경위원회",
  복지: "복지환경위원회",
  안전: "자치행정위원회",
  행정: "자치행정위원회",
  청년: "복지환경위원회",
  교육: "자치행정위원회",
  문화: "복지환경위원회",
  농업: "산업건설위원회",
};

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-full px-3 py-1.5 text-[13px] font-semibold transition",
        active
          ? "bg-brand-600 text-white shadow-sm shadow-brand-600/25"
          : "bg-white text-slate-500 ring-1 ring-slate-200 hover:ring-brand-300 hover:text-brand-600",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

export default function SubmitPage() {
  const [field, setField] = useState<Field | null>(null);
  const [region, setRegion] = useState<Region | null>(null);
  const [type, setType] = useState<string | null>(null);
  const [urgency, setUrgency] = useState<string>("보통");
  const [disclosure, setDisclosure] = useState<string>("개인정보 비공개 후 공개");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [done, setDone] = useState(false);

  const ready = field && region && type && title.trim().length > 3;
  const committee = field ? COMMITTEE[field] ?? "소관 상임위원회" : "소관 상임위원회";
  const submitVisual = visualAssets.submitClassificationPreview;

  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16">
        <div className="card overflow-hidden text-center">
          <div className="bg-gradient-to-br from-accent-500 to-accent-600 px-6 py-10 text-white">
            <CheckCircle2 size={48} className="mx-auto" />
            <h1 className="mt-4 text-2xl font-black">제안이 분류·등록되었습니다</h1>
            <p className="mt-1 text-sm text-accent-50">가상 접수번호 No.5119 · 시연용 데모</p>
          </div>
          <div className="p-6 text-left">
            <p className="mb-3 text-sm font-bold text-brand-800">이렇게 정책 데이터가 됩니다</p>
            <dl className="space-y-2.5 text-sm">
              <Row k="제목" v={title} />
              <Row k="분류" v={`${field} · ${region} · ${type}`} />
              <Row k="긴급도 / 공개" v={`${urgency} · ${disclosure}`} />
              <Row k="소관 검토" v={committee} />
              <Row k="처리 경로" v="접수 → 분류(완료) → 소관검토 → 집행부협의 → 의정연계 → 결과공개 → 사후점검" />
            </dl>
            <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-[12px] leading-relaxed text-amber-800 ring-1 ring-amber-600/15">
              실제 ‘의회에 바란다’ 게시판이라면 여기서 답변 한 번으로 종료됩니다. PT-Track은 위
              경로를 따라 처리상태와 의정반영을 끝까지 공개합니다.
            </p>
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => {
                  setDone(false);
                  setTitle("");
                  setBody("");
                  setField(null);
                  setRegion(null);
                  setType(null);
                }}
                className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50"
              >
                다시 작성
              </button>
              <Link
                href="/proposals"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
              >
                제안 탐색 보기 <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="mb-7 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Submit</p>
        <h1 className="text-2xl font-extrabold tracking-tight text-brand-900 sm:text-3xl">시민 제안하기</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          제안을 작성할 때 <b className="text-brand-600">분야·지역·유형</b>을 함께 선택하면, 글이 곧바로
          분류된 정책 데이터가 됩니다. 이것이 단순 게시판과의 핵심 차이입니다.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm lg:sticky lg:top-24">
          <Image
            src={submitVisual.src}
            alt={submitVisual.alt}
            width={submitVisual.width}
            height={submitVisual.height}
            sizes="(max-width: 1024px) 100vw, 430px"
            className="h-auto w-full"
          />
        </div>

        <div className="card space-y-6 p-6">
          <Field label="정책 분야" required>
            <div className="flex flex-wrap gap-1.5">
              {FIELDS.map((f) => (
                <Pill key={f} active={field === f} onClick={() => setField(f)}>
                  {f}
                </Pill>
              ))}
            </div>
          </Field>

        <Field label="지역" required>
          <div className="flex flex-wrap gap-1.5">
            {REGIONS.map((r) => (
              <Pill key={r} active={region === r} onClick={() => setRegion(r)}>
                {r}
              </Pill>
            ))}
          </div>
        </Field>

        <Field label="제안 유형" required>
          <div className="flex flex-wrap gap-1.5">
            {TYPES.map((t) => (
              <Pill key={t} active={type === t} onClick={() => setType(t)}>
                {t}
              </Pill>
            ))}
          </div>
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="긴급도">
            <div className="flex flex-wrap gap-1.5">
              {URGENCY.map((u) => (
                <Pill key={u} active={urgency === u} onClick={() => setUrgency(u)}>
                  {u}
                </Pill>
              ))}
            </div>
          </Field>
          <Field label="공개 범위">
            <div className="flex flex-wrap gap-1.5">
              {DISCLOSURE.map((d) => (
                <Pill key={d} active={disclosure === d} onClick={() => setDisclosure(d)}>
                  {d}
                </Pill>
              ))}
            </div>
          </Field>
        </div>

        <Field label="제목" required>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="예: 고덕신도시 광역버스 배차 간격 개선 요청"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </Field>

        <Field label="내용">
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            placeholder="현황과 문제점, 바라는 개선 방향을 적어주세요."
            className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </Field>

        {/* 실시간 분류 미리보기 */}
        {(field || region || type) && (
          <div className="rounded-xl bg-brand-50/60 p-4 ring-1 ring-brand-100">
            <p className="flex items-center gap-1.5 text-[12px] font-bold text-brand-600">
              <Sparkles size={13} /> 분류 미리보기
            </p>
            <p className="mt-1.5 text-sm text-slate-600">
              이 제안은{" "}
              <b className="text-brand-700">
                {field ?? "—"} · {region ?? "—"} · {type ?? "—"}
              </b>
              (으)로 분류되어 <b className="text-brand-700">{committee}</b> 검토 대상이 됩니다.
            </p>
          </div>
        )}

        <button
          disabled={!ready}
          onClick={() => setDone(true)}
          className="w-full rounded-xl bg-brand-600 py-3.5 text-sm font-bold text-white transition enabled:hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          {ready ? "제안 분류·등록 (데모)" : "분야·지역·유형·제목을 입력하세요"}
        </button>
          <p className="text-center text-[12px] text-slate-400">
            시연용 데모입니다. 실제 접수는 평택시의회 ‘의회에 바란다’에서 이루어집니다.
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-bold text-slate-600">
        {label}
        {required && <span className="ml-1 text-brand-500">*</span>}
      </label>
      {children}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-3 border-b border-slate-100 pb-2.5 last:border-0">
      <dt className="w-20 shrink-0 text-[13px] font-bold text-slate-400">{k}</dt>
      <dd className="flex-1 text-[13px] text-slate-700">{v}</dd>
    </div>
  );
}
