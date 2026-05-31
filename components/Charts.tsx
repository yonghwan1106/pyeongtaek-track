"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  CartesianGrid,
  LabelList,
} from "recharts";
import type { Slice } from "@/lib/format";
import { fieldHex, statusMeta, stageHex } from "@/lib/format";
import type { Field, Status } from "@/lib/proposals";

const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid #ececf3",
  boxShadow: "0 8px 24px -12px rgba(31,27,58,0.25)",
  fontSize: 13,
  padding: "8px 12px",
};

export function FieldDonut({ data }: { data: Slice[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={58}
          outerRadius={92}
          paddingAngle={2}
          strokeWidth={0}
        >
          {data.map((d) => (
            <Cell key={d.name} fill={fieldHex[d.name as Field] ?? "#9279d2"} />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}건`, "제안"]} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function StatusDonut({ data }: { data: Slice[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={58}
          outerRadius={92}
          paddingAngle={2}
          strokeWidth={0}
        >
          {data.map((d) => (
            <Cell key={d.name} fill={statusMeta[d.name as Status]?.hex ?? "#94a3b8"} />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}건`, "제안"]} />
      </PieChart>
    </ResponsiveContainer>
  );
}

// 처리단계 퍼널 — 가로 막대(누적 깔때기)
export function StageFunnel({ data }: { data: Slice[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 28, top: 4, bottom: 4 }}>
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="name"
          width={72}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 12, fill: "#574e74", fontWeight: 600 }}
        />
        <Tooltip
          contentStyle={tooltipStyle}
          cursor={{ fill: "#f4f2fb" }}
          formatter={(v) => [`${v}건 도달`, "누적"]}
        />
        <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={20}>
          {data.map((_, i) => (
            <Cell key={i} fill={stageHex[i]} />
          ))}
          <LabelList
            dataKey="value"
            position="right"
            style={{ fontSize: 12, fontWeight: 700, fill: "#574e74" }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function MonthlyTrend({ data }: { data: Slice[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ left: -18, right: 8, top: 8, bottom: 4 }}>
        <defs>
          <linearGradient id="trend" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7656c1" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#7656c1" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#eee" vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11, fill: "#8a83a3" }}
          tickFormatter={(v) => String(v).replace(/^\d{4}\./, "")}
        />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#8a83a3" }} width={34} />
        <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}건`, "접수"]} />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#6244a8"
          strokeWidth={2.5}
          fill="url(#trend)"
          dot={{ r: 3, fill: "#6244a8" }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function HBar({ data, color = "#6244a8" }: { data: Slice[]; color?: string }) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(180, data.length * 38)}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 28, top: 4, bottom: 4 }}>
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="name"
          width={96}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 12, fill: "#574e74", fontWeight: 600 }}
        />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#f4f2fb" }} formatter={(v) => [`${v}건`, "제안"]} />
        <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={18} fill={color}>
          <LabelList dataKey="value" position="right" style={{ fontSize: 12, fontWeight: 700, fill: "#574e74" }} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
