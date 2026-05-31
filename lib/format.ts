// 색/라벨 매핑 + 집계 헬퍼
import {
  PROPOSALS,
  STAGES,
  FIELDS,
  REGIONS,
  stageIndex,
} from "./proposals";
import type { Proposal, Field, Stage, Status, Region, LinkTag } from "./proposals";

export const statusMeta: Record<
  Status,
  { cls: string; dot: string; bar: string; hex: string }
> = {
  반영: { cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20", dot: "bg-emerald-500", bar: "bg-emerald-500", hex: "#10b981" },
  일부반영: { cls: "bg-lime-50 text-lime-700 ring-1 ring-lime-600/20", dot: "bg-lime-500", bar: "bg-lime-500", hex: "#84cc16" },
  검토중: { cls: "bg-sky-50 text-sky-700 ring-1 ring-sky-600/20", dot: "bg-sky-500", bar: "bg-sky-500", hex: "#0ea5e9" },
  장기검토: { cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20", dot: "bg-amber-500", bar: "bg-amber-500", hex: "#f59e0b" },
  미반영: { cls: "bg-slate-100 text-slate-600 ring-1 ring-slate-500/20", dot: "bg-slate-400", bar: "bg-slate-400", hex: "#94a3b8" },
};

// 분야별 차트 색 (recharts)
export const fieldHex: Record<Field, string> = {
  교통: "#6244a8",
  도시개발: "#7656c1",
  복지: "#d6457f",
  환경: "#2f9e6e",
  안전: "#e0603a",
  청년: "#0ea5e9",
  평택항: "#1f7a8c",
  농업: "#7a9e2f",
  산업: "#9279d2",
  문화: "#c026d3",
  교육: "#f59e0b",
  행정: "#64748b",
};

// 처리단계 7단계 — 보라→라임 진행 그라데이션
export const stageHex: string[] = [
  "#b3a2e1", // 접수
  "#9279d2", // 분류
  "#7656c1", // 소관검토
  "#6244a8", // 집행부협의
  "#4f86b0", // 의정연계
  "#5cae6b", // 결과공개
  "#84cc16", // 사후점검
];

export const stageColorOf = (s: Stage) => stageHex[stageIndex(s)] ?? "#9279d2";

export const linkLabel: Record<LinkTag, string> = {
  조례검토: "조례검토",
  예산심사: "예산심사",
  행정사무감사: "행정사무감사",
  시정질문: "시정질문",
  "7분자유발언": "7분 자유발언",
  현장방문: "현장방문",
  간담회: "간담회",
  집행부이송: "집행부 이송",
  주민조례청구안내: "주민조례청구 안내",
};

// ── 집계 ───────────────────────────────────────────────
export interface Slice {
  name: string;
  value: number;
}

export function tally(items: Proposal[], pick: (p: Proposal) => string): Slice[] {
  const m = new Map<string, number>();
  for (const it of items) m.set(pick(it), (m.get(pick(it)) ?? 0) + 1);
  return [...m.entries()].map(([name, value]) => ({ name, value }));
}

export function byField(items = PROPOSALS): Slice[] {
  return FIELDS.map((f) => ({ name: f, value: items.filter((p) => p.field === f).length })).filter(
    (s) => s.value > 0
  );
}

export function byStatus(items = PROPOSALS): Slice[] {
  const order: Status[] = ["반영", "일부반영", "검토중", "장기검토", "미반영"];
  return order.map((s) => ({ name: s, value: items.filter((p) => p.status === s).length }));
}

export function byRegion(items = PROPOSALS): Slice[] {
  return REGIONS.map((r) => ({ name: r, value: items.filter((p) => p.region === r).length }));
}

// 처리단계 퍼널 — 각 단계 이상 도달한 제안 수(누적 깔때기)
export function stageFunnel(items = PROPOSALS): Slice[] {
  return STAGES.map((s, i) => ({
    name: s,
    value: items.filter((p) => stageIndex(p.stage) >= i).length,
  }));
}

// 월별 접수 추이 (YYYY.MM)
export function monthly(items = PROPOSALS): Slice[] {
  const m = new Map<string, number>();
  for (const it of items) {
    const ym = it.date.slice(0, 7); // YYYY.MM
    m.set(ym, (m.get(ym) ?? 0) + 1);
  }
  return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([name, value]) => ({ name, value }));
}

// 의정연계 태그 빈도
export function linkFrequency(items = PROPOSALS): Slice[] {
  const m = new Map<string, number>();
  for (const it of items) for (const l of it.links) m.set(l, (m.get(l) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([name, value]) => ({ name, value }));
}

// 반복현안 키워드 클러스터 (리포트용)
const ISSUE_KEYWORDS = ["화양지구", "신안산선", "평택항", "소극행정", "고덕", "청년", "유기동물", "구도심"];
export function repeatedIssues(items = PROPOSALS): Slice[] {
  return ISSUE_KEYWORDS.map((k) => ({
    name: k,
    value: items.filter((p) => p.title.includes(k) || p.summary.includes(k)).length,
  }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
}

// 반영률(반영 + 일부반영) / 의정연계율
export function reflectionRate(items = PROPOSALS): number {
  const n = items.filter((p) => p.status === "반영" || p.status === "일부반영").length;
  return Math.round((n / items.length) * 100);
}
export function linkedCount(items = PROPOSALS): number {
  return items.filter((p) => p.links.length > 0).length;
}

export const won = (n: number) => n.toLocaleString("ko-KR");
