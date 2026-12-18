import { DATA } from "../data/content";
import { INSIGHTS } from "../data/insights";

/* 포트폴리오 PDF (A4 가로)
   1쪽 소개 · 대표작 한 쪽씩 · 마지막 쪽 나머지 프로젝트와 기술
   대표작은 주소 뒤 ?pick=id,id,... 로 바꿀 수 있습니다. */

const SITE = "https://yhoon3002.github.io";
const DEFAULT_PICK = ["public-dashboard", "pipeline-admin", "snapforge", "schedule-bot"];

// 대표 화면으로 쓸 스크린샷 제목(없으면 GIF가 아닌 주요 사진을 앞에서부터 고릅니다)
const HERO = {
  "schedule-bot": ["채팅으로 일정 삭제", "일정 추가 모달", "캘린더 일간 보기"],
  snapforge: ["실시간 전투", "카드 공개 · 덱 빌더", "공성 · 결과"],
};

const ALL = [...DATA.projects, ...DATA.toys];
const byId = Object.fromEntries(ALL.map((p) => [p.id, p]));

function pickShots(p, n = 3) {
  const want = HERO[p.id];
  if (want) {
    const found = want.map((t) => p.shots.find((s) => s.title === t)).filter(Boolean);
    if (found.length >= n) return found.slice(0, n);
  }
  const still = p.shots.filter((s) => !s.anim && !s.minor);
  const rest = p.shots.filter((s) => !still.includes(s));
  return [...still, ...rest].slice(0, n);
}

const metaOf = (p, k) => p.meta?.find((m) => m.k === k)?.v;

function Head({ page, total }) {
  return (
    <div className="pg-head">
      <span>{DATA.name} · Portfolio</span>
      <span>{page} / {total}</span>
    </div>
  );
}

function Cover({ picks, total }) {
  return (
    <section className="page cover">
      <Head page={1} total={total} />
      <div className="cover-body">
        <div className="cover-left">
          <div className="eyebrow">PORTFOLIO · 2026</div>
          <h1>{DATA.name}<small>{DATA.role}</small></h1>
          <p className="headline">{DATA.headline}</p>
          <dl className="summary">
            {DATA.summary.map((s) => (
              <div key={s.k}><dt>{s.k}</dt><dd>{s.v}</dd></div>
            ))}
          </dl>
          <div className="contact">
            <a href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}</a>
            <a href={DATA.contact.github}>github.com/yhoon3002</a>
            <a href={DATA.contact.blog}>hoonni3002.tistory.com</a>
          </div>
          <a className="site" href={SITE}>
            <b>yhoon3002.github.io</b> 자세히 보려면 여기를 클릭하세요 ↗
          </a>
        </div>
        <div className="cover-right">
          <div className="label">대표 프로젝트</div>
          {picks.map((p, i) => (
            <a className="toc" key={p.id} href={`#p-${p.id}`}>
              <img src={p.thumb} alt="" />
              <div>
                <b>{String(i + 1).padStart(2, "0")} {p.title}</b>
                <span>{p.tagline}</span>
              </div>
              <em>{i + 2}쪽</em>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Project({ p, page, total }) {
  const ins = INSIGHTS[p.id] ?? {};
  const shots = pickShots(p, 3);
  const dec = ins.decisions?.[0];
  return (
    <section className="page project" id={`p-${p.id}`}>
      <Head page={page} total={total} />
      <div className="pj-top">
        <div>
          <div className="eyebrow">{p.category}</div>
          <h2>{p.title}</h2>
          <p className="tagline">{p.tagline}</p>
        </div>
        <div className="meta">
          {metaOf(p, "Role") && <span><i>역할</i>{metaOf(p, "Role")}</span>}
          {metaOf(p, "Timeline") && <span><i>기간</i>{metaOf(p, "Timeline")}</span>}
        </div>
      </div>
      <div className="pj-body">
        <div className="pj-text">
          <div className="blk">
            <h3>만든 것</h3>
            <ul>
              {p.features.slice(0, 3).map((f) => (
                <li key={f.title}><b>{f.title}</b>{f.desc}</li>
              ))}
            </ul>
          </div>
          {dec && (
            <div className="blk dec">
              <h3>문제 해결</h3>
              <p><b>{dec.title}</b></p>
              <p className="sm"><i>문제</i>{dec.problem}</p>
              <p className="sm"><i>해결</i>{dec.fix}</p>
            </div>
          )}
          <div className="stack">{p.stack.slice(0, 9).map((s) => <span key={s}>{s}</span>)}</div>
        </div>
        <div className="pj-shots">
          {shots[0] && <figure className="big"><img src={shots[0].src} alt={shots[0].alt} /><figcaption>{shots[0].title}</figcaption></figure>}
          <div className="row">
            {shots.slice(1).map((s) => (
              <figure key={s.title}><img src={s.src} alt={s.alt} /><figcaption>{s.title}</figcaption></figure>
            ))}
          </div>
        </div>
      </div>
      <a className="more" href={`${SITE}/#/p/${p.id}`}>
        자세히 보기 · yhoon3002.github.io/#/p/{p.id} ↗
      </a>
    </section>
  );
}

function Others({ others, page, total }) {
  return (
    <section className="page others">
      <Head page={page} total={total} />
      <h2>그 밖의 프로젝트</h2>
      <p className="sub">누르면 사이트에서 자세히 볼 수 있습니다.</p>
      <div className="grid">
        {others.map((p) => (
          <a className="card" key={p.id} href={`${SITE}/#/p/${p.id}`}>
            <img src={p.thumb} alt="" />
            <div>
              <b>{p.title}</b>
              <span>{p.tagline}</span>
              <em>{metaOf(p, "Role")} · {metaOf(p, "Timeline")}</em>
            </div>
          </a>
        ))}
      </div>
      <h2 className="sk">기술</h2>
      <div className="skills">
        {DATA.skills.map((c) => (
          <div key={c.cat}>
            <b>{c.cat}</b>
            <span>{c.items.map((it) => (typeof it === "string" ? it : it.name)).join(" · ")}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Print() {
  const q = new URLSearchParams(location.search).get("pick");
  const ids = (q ? q.split(",") : DEFAULT_PICK).filter((id) => byId[id]);
  const picks = ids.map((id) => byId[id]);
  const others = ALL.filter((p) => !ids.includes(p.id));
  const total = picks.length + 2;
  return (
    <main>
      <Cover picks={picks} total={total} />
      {picks.map((p, i) => <Project key={p.id} p={p} page={i + 2} total={total} />)}
      <Others others={others} page={total} total={total} />
    </main>
  );
}
