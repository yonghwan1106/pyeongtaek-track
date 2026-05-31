import { statusMeta, fieldHex, stageColorOf, linkLabel } from "@/lib/format";
import { stageIndex, STAGES } from "@/lib/proposals";
import type { Field, Stage, Status, LinkTag } from "@/lib/proposals";

export function StatusBadge({ status }: { status: Status }) {
  const m = statusMeta[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${m.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${m.dot}`} />
      {status}
    </span>
  );
}

export function FieldBadge({ field }: { field: Field }) {
  return (
    <span
      className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold"
      style={{ color: fieldHex[field], background: `${fieldHex[field]}14` }}
    >
      {field}
    </span>
  );
}

export function StageTag({ stage }: { stage: Stage }) {
  const c = stageColorOf(stage);
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
      style={{ color: c, background: `${c}1a` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
      {stage}
    </span>
  );
}

export function LinkChip({ tag }: { tag: LinkTag }) {
  return (
    <span className="rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-600 ring-1 ring-brand-100">
      {linkLabel[tag]}
    </span>
  );
}

export function OriginTag({ origin }: { origin: "실제" | "예시" }) {
  return origin === "실제" ? (
    <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 ring-1 ring-emerald-600/20">
      실제 게시물
    </span>
  ) : (
    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
      예시
    </span>
  );
}

export function SectionTitle({
  kicker,
  title,
  desc,
}: {
  kicker?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mb-5">
      {kicker && (
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-brand-400">{kicker}</p>
      )}
      <h2 className="text-xl font-extrabold tracking-tight text-brand-900 sm:text-2xl">{title}</h2>
      {desc && <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{desc}</p>}
    </div>
  );
}

// 미니 단계 진행 표시 — 7단계 중 현재 위치
export function StageProgress({ stage }: { stage: Stage }) {
  const cur = stageIndex(stage);
  return (
    <div className="flex items-center gap-1">
      {STAGES.map((s, i) => (
        <span
          key={s}
          title={s}
          className="h-1.5 flex-1 rounded-full transition"
          style={{ background: i <= cur ? stageColorOf(stage) : "#e8e6f0" }}
        />
      ))}
    </div>
  );
}
