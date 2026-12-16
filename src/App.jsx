import { useState } from "react";
import { flushSync } from "react-dom";
import { DATA } from "./data/content";
import Nav from "./components/Nav";
import WidgetBoard from "./components/WidgetBoard";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import About from "./components/About";
import ProjectDetail from "./components/ProjectDetail";
import ClayDents from "./components/ClayDents";
import usePrefersReducedMotion from "./hooks/usePrefersReducedMotion";

export default function App() {
  const [openId, setOpenId] = useState(null);
  const project = DATA.projects.find((p) => p.id === openId);
  const reduced = usePrefersReducedMotion();

  const canTransition = () => document.startViewTransition && !reduced;

  const navigate = (nextId, afterSwap) => {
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
      <Nav resetKey={openId} onNavigate={(id) => navigate(null, () => scrollToId(id))} />

      <main className="max-w-[1060px] mx-auto p-[clamp(14px,3.5vw,40px)]">
        {project ? (
          <ProjectDetail
            key={project.id}
            project={project}
            onBack={() => navigate(null, () => scrollToId("work"))}
            onOpen={openProject}
          />
        ) : (
          <>
            <WidgetBoard />
            <Work onOpen={openProject} />
            <Skills />
            <Experience onOpen={openProject} />
            <About />
          </>
        )}
        <p className="text-center text-xs text-faint pt-[44px] pb-2">
          © {new Date().getFullYear()} — {DATA.name} · Made with care
        </p>
      </main>
    </div>
  );
}
