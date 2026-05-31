"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { PROPOSALS, FIELDS, REGIONS } from "@/lib/proposals";
import type { Field, Region, Status } from "@/lib/proposals";
import { visualAssets } from "@/lib/visualAssets";
import { FieldBadge, StatusBadge, StageProgress, LinkChip, OriginTag } from "@/components/ui";
import { Search } from "lucide-react";

const STATUSES: Status[] = ["반영", "일부반영", "검토중", "장기검토", "미반영"];

function Chip({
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

export default function ProposalsPage() {
  const [q, setQ] = useState("");
  const [field, setField] = useState<Field | null>(null);
  const [region, setRegion] = useState<Region | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const [sort, setSort] = useState<"recent" | "views">("recent");

  const filtered = useMemo(() => {
    const r = PROPOSALS.filter(
      (p) =>
        (!field || p.field === field) &&
        (!region || p.region === region) &&
        (!status || p.status === status) &&
        (!q || p.title.includes(q) || p.summary.includes(q))
    );
    return [...r].sort((a, b) =>
      sort === "views" ? b.views - a.views : b.date.localeCompare(a.date)
    );
  }, [q, field, region, status, sort]);

  const reset = () => {
    setField(null);
    setRegion(null);
    setStatus(null);
    setQ("");
  };
  const explorationVisual = visualAssets.pyeongtaekIssueMap;

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="mb-7 grid gap-5 lg:grid-cols-[1fr_420px] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-400">Explore</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-brand-900 sm:text-3xl">제안 탐색</h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-500">
            분야·지역·처리결과로 시민 제안을 탐색하세요. 각 제안은 분류와 처리단계, 의정활동 연계
            정보를 갖습니다.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
          <Image
            src={explorationVisual.src}
            alt={explorationVisual.alt}
            width={explorationVisual.width}
            height={explorationVisual.height}
            sizes="(max-width: 1024px) 100vw, 420px"
            className="h-auto w-full"
          />
        </div>
      </div>

      {/* 필터 패널 */}
      <div className="card p-5">
        <div className="relative mb-4">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="제목·내용 검색 (예: 화양지구, 청년, 평택항)"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div className="space-y-3">
          <FilterRow label="분야">
            {FIELDS.map((f) => (
              <Chip key={f} active={field === f} onClick={() => setField(field === f ? null : f)}>
                {f}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="지역">
            {REGIONS.map((r) => (
              <Chip key={r} active={region === r} onClick={() => setRegion(region === r ? null : r)}>
                {r}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="처리결과">
            {STATUSES.map((s) => (
              <Chip key={s} active={status === s} onClick={() => setStatus(status === s ? null : s)}>
                {s}
              </Chip>
            ))}
          </FilterRow>
        </div>
      </div>

      {/* 결과 헤더 */}
      <div className="mb-3 mt-6 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          총 <b className="tnum text-brand-700">{filtered.length}</b>건
          {(field || region || status || q) && (
            <button onClick={reset} className="ml-3 text-xs font-bold text-brand-500 hover:underline">
              필터 초기화
            </button>
          )}
        </p>
        <div className="flex gap-1.5 text-xs font-semibold">
          <button
            onClick={() => setSort("recent")}
            className={sort === "recent" ? "text-brand-700" : "text-slate-400 hover:text-slate-600"}
          >
            최신순
          </button>
          <span className="text-slate-300">·</span>
          <button
            onClick={() => setSort("views")}
            className={sort === "views" ? "text-brand-700" : "text-slate-400 hover:text-slate-600"}
          >
            조회순
          </button>
        </div>
      </div>

      {/* 결과 리스트 */}
      <ul className="space-y-3">
        {filtered.map((p) => (
          <li key={p.id}>
            <Link href={`/proposals/${p.id}`} className="group block card p-5 transition hover:ring-2 hover:ring-brand-300/40">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <FieldBadge field={p.field} />
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                      {p.region}
                    </span>
                    <OriginTag origin={p.origin} />
                    <span className="tnum text-[11px] text-slate-400">No.{p.no}</span>
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-800 group-hover:text-brand-700">
                    {p.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-500">
                    {p.summary}
                  </p>
                  {p.links.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {p.links.map((l) => (
                        <LinkChip key={l} tag={l} />
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-end gap-2 text-right">
                  <StatusBadge status={p.status} />
                  <span className="tnum text-[11px] text-slate-400">{p.date}</span>
                  <span className="tnum text-[11px] text-slate-400">조회 {p.views.toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-3.5 flex items-center gap-3">
                <span className="w-16 text-[11px] font-bold text-slate-400">{p.stage}</span>
                <div className="flex-1">
                  <StageProgress stage={p.stage} />
                </div>
              </div>
            </Link>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="card p-10 text-center text-sm text-slate-400">조건에 맞는 제안이 없습니다.</li>
        )}
      </ul>
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="w-16 shrink-0 pt-1.5 text-xs font-bold text-slate-400">{label}</span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}
