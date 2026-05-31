"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Landmark } from "lucide-react";

const NAV = [
  { href: "/", label: "대시보드" },
  { href: "/proposals", label: "제안 탐색" },
  { href: "/report", label: "분기 정책보고서" },
  { href: "/submit", label: "시민 제안하기" },
];

export default function SiteHeader() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100/80 bg-white/85 backdrop-blur-md">
      <div className="h-1 w-full bg-gradient-to-r from-brand-600 via-brand-400 to-accent-500" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm shadow-brand-600/30 transition group-hover:bg-brand-700">
            <Landmark size={18} strokeWidth={2.2} />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-brand-800">
              평택 시민제안 정책추적
            </span>
            <span className="block text-[11px] font-medium text-brand-400">
              PT-Track · 의회에 바란다 고도화 모델
            </span>
          </span>
        </Link>

        <nav className="flex min-w-0 flex-1 items-center justify-end gap-1 overflow-x-auto">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={[
                "whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition",
                isActive(n.href)
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-500 hover:bg-slate-50 hover:text-brand-700",
              ].join(" ")}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
