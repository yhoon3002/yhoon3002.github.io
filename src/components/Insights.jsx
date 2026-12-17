import { Github, Code2, Wrench, MessageSquareQuote, Flag } from "lucide-react";
import { insightCounts } from "../data/insights";

const KNOB =
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] text-ink cursor-pointer squish clay-knob transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

function Row({ k, children, tone }) {
  if (!children) return null;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-x-4 gap-y-1">
      <dt className="text-[12.5px] font-medium pt-[2px]" style={{ color: tone ?? "var(--color-soft)" }}>{k}</dt>
      <dd className="text-[14px] leading-[1.75] text-[#4A443A] break-keep">{children}</dd>
    </div>
  );
}

const CARD = "clay rounded-[30px] px-[clamp(20px,3vw,28px)] py-6";

export function PartCard({ part }) {
  return (
    <dl className={`${CARD} flex flex-col gap-3`}>
      <Row k="팀원이 맡은 것">{part.others}</Row>
      <Row k="AI 활용" tone="#6B4A8C">{part.ai}</Row>
    </dl>
  );
}

export function CodeCard({ c }) {
  return (
    <article className={CARD}>
      <h3 className="font-display text-[18px] font-medium break-keep">{c.title}</h3>
      <p className="text-[14px] leading-[1.75] text-[#4A443A] mt-3 break-keep">{c.why}</p>
      <div className="mt-4 rounded-[20px] overflow-hidden bg-[#2A2C42] shadow-[inset_3px_4px_10px_rgba(0,0,0,.45)]" data-dent="dark">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-[12px] text-cream/70 border-b border-white/10">
          <span className="font-mono truncate">{c.file}</span>
          <a href={c.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#F2D488] hover:underline flex-none">
            <Github size={13} />원본 코드
          </a>
        </div>
        <pre className="text-[12.5px] leading-[1.65] text-[#E8E2D4] font-mono px-4 py-4 overflow-x-auto">
          <code>{c.code}</code>
        </pre>
      </div>
    </article>
  );
}

export function DecisionCard({ d }) {
  return (
    <article className={CARD}>
      <h3 className="font-display text-[18px] font-medium break-keep">{d.title}</h3>
      <dl className="flex flex-col gap-3 mt-4">
        <Row k="처음 결정">{d.decision}</Row>
        <Row k="문제" tone="#B0543A">{d.problem}</Row>
        <Row k="고친 방법" tone="#2C625C">{d.fix}</Row>
        <Row k="결과">{d.result}</Row>
        <Row k="배운 것" tone="#96690F">{d.learned}</Row>
      </dl>
      {d.links?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {d.links.map((l) => (
            <a key={l.href} className={KNOB} href={l.href} target="_blank" rel="noreferrer">
              <Github size={14} />{l.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export function RetroCard({ r }) {
  return (
    <dl className={`${CARD} flex flex-col gap-3`}>
      <Row k="어떻게 이끌었나">{r.led}</Row>
      <Row k="진행 방식">{r.how}</Row>
      <Row k="잘 된 것" tone="#2C625C">{r.good}</Row>
      <Row k="아쉬운 것" tone="#B0543A">{r.bad}</Row>
      <Row k="다음엔" tone="#96690F">{r.next}</Row>
    </dl>
  );
}

// 리스트 카드에 붙는 작은 배지: 상세에 무엇이 들어 있는지 미리 보여줌
const BADGE = "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] text-[#5A5346] bg-[#EFE8DA] shadow-[inset_1px_2px_3px_rgba(160,140,100,.35)]";

export function InsightBadges({ id, className = "" }) {
  const n = insightCounts(id);
  if (!n) return null;
  const items = [
    n.code > 0 && { icon: Code2, label: `직접 쓴 코드 ${n.code}` },
    n.decisions > 0 && { icon: Wrench, label: `고친 결정 ${n.decisions}` },
    n.led && { icon: Flag, label: "리드" },
  ].filter(Boolean);
  if (!items.length) return null;
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map(({ icon: Icon, label }) => (
        <span key={label} className={BADGE}><Icon size={12} className="text-gold-deep" />{label}</span>
      ))}
    </div>
  );
}
