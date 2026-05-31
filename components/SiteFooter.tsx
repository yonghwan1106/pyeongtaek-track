import { TOTAL_BACKLOG, SNAPSHOT_DATE } from "@/lib/proposals";
import { won } from "@/lib/format";

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-sm font-bold text-brand-800">평택 시민제안 정책추적 대시보드</p>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-slate-500">
              평택시의회 ‘의회에 바란다’에 축적된 {won(TOTAL_BACKLOG)}건의 시민 목소리를
              분류·추적·공개하여 조례·예산·행정사무감사로 연결하는 평택형 의정반영 추적 모델의
              시연용 프로토타입입니다.
            </p>
          </div>
          <div className="text-[13px] text-slate-500">
            <p className="font-semibold text-slate-700">데이터 출처</p>
            <ul className="mt-2 space-y-1">
              <li>‘의회에 바란다’ 공개 게시물</li>
              <li>(누적 {won(TOTAL_BACKLOG)}건, {SNAPSHOT_DATE} 기준)</li>
              <li className="text-slate-400">+ 평택 현안 기반 예시 데이터 혼합</li>
            </ul>
          </div>
          <div className="text-[13px] text-slate-500">
            <p className="font-semibold text-slate-700">공모 정보</p>
            <ul className="mt-2 space-y-1">
              <li>2026 평택시의회 정책 아이디어 공모</li>
              <li>접수 2026. 5. 13. ~ 7. 16.</li>
              <li>분야 ① 의정·시정 발전 방안</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 rounded-lg bg-amber-50 px-4 py-3 text-[12px] leading-relaxed text-amber-800 ring-1 ring-amber-600/15">
          ⚠️ 본 사이트는 공모 제안 설명을 위한 <b>시연용 프로토타입</b>이며 평택시의회의 공식
          시스템이 아닙니다. 처리단계·의정연계 등 일부 표시는 제안하는 운영 모델을 보여주기 위한
          예시이며 실제 의정 처리 결과와 다를 수 있습니다.
        </p>
      </div>
    </footer>
  );
}
