import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { DATA } from "./data/content";
import Nav from "./components/Nav";
import WidgetBoard from "./components/WidgetBoard";
import Work from "./components/Work";
import Toys from "./components/Toys";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import About from "./components/About";
import Contact from "./components/Contact";
import ProjectDetail from "./components/ProjectDetail";
import ClayDents from "./components/ClayDents";
import usePrefersReducedMotion from "./hooks/usePrefersReducedMotion";

const ALL_IDS = new Set([...DATA.projects, ...DATA.toys].map((p) => p.id));
const HASH_PREFIX = "#/p/";
const idFromHash = () => {
  const h = window.location.hash;
  if (!h.startsWith(HASH_PREFIX)) return null;
  const id = decodeURIComponent(h.slice(HASH_PREFIX.length));
  return ALL_IDS.has(id) ? id : null;
};
const BASE_TITLE = document.title;

export default function App() {
  const [openId, setOpenId] = useState(idFromHash);
  const project = DATA.projects.find((p) => p.id === openId) ?? DATA.toys.find((p) => p.id === openId);
  const homeAnchor = project && DATA.toys.includes(project) ? "toys" : "work";
  const reduced = usePrefersReducedMotion();

  const canTransition = () => document.startViewTransition && !reduced;

  // 브라우저 뒤로/앞으로 가기와 직접 입력한 주소(#/p/<id>)를 상태와 맞춤
  useEffect(() => {
    const onHash = () => setOpenId(idFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = project ? `${project.title} — ${DATA.name} 포트폴리오` : BASE_TITLE;
  }, [project]);

  const syncHash = (nextId) => {
    const next = nextId ? `${HASH_PREFIX}${encodeURIComponent(nextId)}` : "";
    if (window.location.hash === next) return;
    const url = window.location.pathname + window.location.search + next;
    if (nextId) window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
  };

  const navigate = (nextId, afterSwap) => {
    syncHash(nextId);
    if (canTransition()) {
      document.startViewTransition(() => {
        flushSync(() => setOpenId(nextId));
        afterSwap?.();
      });
    } else {
      setOpenId(nextId);
      if (afterSwap) requestAnimationFrame(afterSwap);
    }
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView(canTransition() || reduced ? undefined : { behavior: "smooth" });
  };

  const openProject = (id) => navigate(id, () => window.scrollTo(0, 0));

  return (
    <div className="relative min-h-screen bg-paper text-ink font-sans antialiased">
      <ClayDents />
      {!project && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <span className="home-blob blob-drift-1 w-[520px] h-[520px] top-[9%] -left-[200px] bg-[rgba(79,156,148,.17)]" />
          <span className="home-blob blob-drift-2 w-[460px] h-[460px] top-[27%] -right-[180px] bg-[rgba(155,123,184,.16)]" />
          <span className="home-blob blob-drift-3 w-[500px] h-[500px] top-[46%] -left-[190px] bg-[rgba(196,105,122,.14)]" />
          <span className="home-blob blob-drift-1 w-[480px] h-[480px] top-[64%] -right-[170px] bg-[rgba(107,140,174,.17)]" />
          <span className="home-blob blob-drift-2 w-[540px] h-[540px] top-[84%] -left-[160px] bg-[rgba(214,161,67,.18)]" />
        </div>
      )}
      <Nav resetKey={openId} onNavigate={(id) => navigate(null, () => scrollToId(id))} />

      <main className="relative max-w-[1060px] mx-auto p-[clamp(14px,3.5vw,40px)]">
        {project ? (
          <ProjectDetail
            key={project.id}
            project={project}
            onBack={() => navigate(null, () => scrollToId(homeAnchor))}
            onOpen={openProject}
          />
        ) : (
          <>
            <WidgetBoard />
            <Work onOpen={openProject} />
            <Toys onOpen={openProject} />
            <Skills />
            <Experience onOpen={openProject} />
            <About />
            <Contact />
          </>
        )}
        <p className="text-center text-xs text-faint pt-[44px] pb-2">
          © {new Date().getFullYear()} — {DATA.name} · Made with care
        </p>
      </main>
    </div>
  );
}
