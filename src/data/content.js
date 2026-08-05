import {
  Code2, Stethoscope, MonitorPlay, Keyboard,
  Sparkles, KeyRound, Rocket, Bot, Layers, BarChart3, Database, Palette, Braces, Users,
} from "lucide-react";

export const DATA = {
  name: "Hoony",
  role: "Full-stack developer",
  eyebrow: "portfolio · 2026",
  openToWork: true,
  status: { title: "Open", note: "새 프로젝트 받는 중" },
  building: { label: "Now building", project: "Clay Portfolio", progress: 0.85 },
  stack: [
    { label: "Frontend", on: true },
    { label: "Backend", on: true },
    { label: "AI", on: true },
    { label: "Interactive 3D", on: true },
  ],
  stat: { value: 10, suffix: "+", label: "shipped projects" },
  sections: [
    { id: "work", label: "Work" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],
  quote: { text: "디테일이 프로덕트를 다르게 만든다.", author: "Hoony" },
  about: {
    heading: "개발자이기 전에, 서비스를 만드는 사람.",
    body:
      "사용자에게 무엇이 더 좋은 서비스인지부터 고민하고 만듭니다. 동료도 읽기 쉬운 코드, 반복을 줄이는 자동화, 더 나은 방법에 대한 끊임없는 의심이 저의 작업 방식이에요. 큰 임팩트는 함께일 때 나온다고 믿기에 커뮤니케이션을 즐깁니다.",
    chips: ["Frontend", "Backend", "AI", "Communication"],
  },
  contact: {
    heading: "Let’s build\nsomething together.",
    email: "yhoon3002@gmail.com",
    github: "https://github.com/yhoon3002",
    blog: "https://hoonni3002.tistory.com/",
  },

  projects: [
    {
      id: "si-follow",
      num: "01",
      mood: "#C96B3B",
      title: "SI-Follow",
      tagline: "AI가 코드 초안을 만들어 주는 LLM 기반 코드 자동생성 서비스.",
      category: "AI Web Service · 2024",
      grad: "linear-gradient(140deg,#C96B3B,#7E3D20)",
      icon: Code2,
      tags: ["Next.js", "Django", "Three.js", "Redis", "AWS"],
      links: { github: "https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN01-final-3Team" },
      meta: [
        { k: "Role", v: "팀원 · FE/BE/AI" },
        { k: "Timeline", v: "2024.08 – 11 · 3개월" },
        { k: "Status", v: "Completed" },
      ],
      overview: [
        "개발 흐름을 따라가며 코드를 자동 생성해 주는 LLM 서비스입니다. SK Networks AI 캠프의 파이널 팀 프로젝트로, 3개월 동안 기획부터 배포까지 완주했습니다.",
        "Next.js 프론트엔드 전체를 혼자 맡고 Django·MySQL·Docker로 백엔드를 구축했습니다. GitHub OAuth 로그인과 Redis 세션, react-hook-form 기반 폼, GitHub Actions CI/CD와 도메인 연결까지 서비스의 처음과 끝을 직접 만들었어요. 메인 화면은 여러 번 갈아엎은 끝에 Three.js·GSAP·html2canvas로 3D에서 2D로 자연스럽게 흘러 넘어가는 인트로를 완성했습니다.",
      ],
      features: [
        { icon: Sparkles, title: "3D 모션 인트로", desc: "Three.js·GSAP·html2canvas로 3D에서 2D로 이어지는 메인 경험." },
        { icon: KeyRound, title: "GitHub OAuth", desc: "GitHub 로그인과 Redis 기반 세션 관리." },
        { icon: Rocket, title: "CI/CD 파이프라인", desc: "GitHub Actions 자동 배포와 도메인 연결." },
      ],
    },
    {
      id: "text-farmer",
      num: "02",
      mood: "#8CA46B",
      title: "TextFarmer",
      tagline: "묻고 답하며 의료 정보를 안내하는 의료 특화 AI 챗봇.",
      category: "AI Web Service · 2024",
      grad: "linear-gradient(140deg,#8CA46B,#4A6D2E)",
      icon: Stethoscope,
      tags: ["Vue.js", "Django", "Redis", "Docker"],
      links: { github: "https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN01-4th-4Team" },
      meta: [
        { k: "Role", v: "팀원 · FE/BE" },
        { k: "Timeline", v: "2024.07 – 08 · 1개월" },
        { k: "Status", v: "Completed" },
      ],
      overview: [
        "의료 도메인에 특화된 AI 챗봇 서비스입니다. 한 달이라는 짧은 기간 안에 기획부터 배포까지 완주한 팀 프로젝트예요.",
        "Vue.js 프론트엔드 전체를 혼자 맡고 Django·MySQL·Docker로 백엔드를 구축했습니다. 카카오 OAuth 로그인과 Redis 세션을 붙이고, GitHub Actions CI/CD와 도메인 연결로 배포 자동화까지 마무리했습니다.",
      ],
      features: [
        { icon: Bot, title: "의료 특화 챗봇", desc: "의료 도메인에 맞춘 대화형 AI 경험." },
        { icon: KeyRound, title: "카카오 OAuth", desc: "카카오 로그인과 Redis 세션 관리." },
        { icon: Rocket, title: "배포 자동화", desc: "GitHub Actions CI/CD와 도메인 연결." },
      ],
    },
    {
      id: "waiting",
      num: "03",
      mood: "#6B8CAE",
      title: "Waiting",
      tagline: "흩어진 OTT를 한곳에 — 관리자 인사이트까지 담은 통합 OTT 플랫폼.",
      category: "Web Service · 2024",
      grad: "linear-gradient(140deg,#6B8CAE,#3C5A78)",
      icon: MonitorPlay,
      tags: ["Vue.js", "Django", "D3.js", "MySQL"],
      links: { github: "https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN01-2nd-1Team" },
      meta: [
        { k: "Role", v: "팀원 · FE/BE" },
        { k: "Timeline", v: "2024.06 – 07 · 1개월" },
        { k: "Status", v: "Completed" },
      ],
      overview: [
        "여러 OTT의 콘텐츠를 한곳에서 즐기는 통합 OTT 플랫폼입니다. 사용자 화면과 함께, 구매 동향과 고객 이탈을 분석하는 관리자 대시보드까지 갖춘 팀 프로젝트입니다.",
        "Vue.js 프론트엔드 전체를 혼자 개발하고 Django·MySQL·Docker로 백엔드를 구축했습니다. 관리자 대시보드에서는 D3.js 시각화로 구매 동향과 이탈 신호를 한눈에 읽을 수 있게 만들었어요.",
      ],
      features: [
        { icon: Layers, title: "통합 OTT", desc: "흩어진 OTT 콘텐츠를 하나의 서비스에서." },
        { icon: BarChart3, title: "관리자 대시보드", desc: "구매 동향·고객 이탈 분석을 D3.js로 시각화." },
        { icon: Database, title: "풀스택 구축", desc: "Django·MySQL·Docker 기반 백엔드까지 직접." },
      ],
    },
    {
      id: "keystom",
      num: "04",
      mood: "#9B7BB8",
      title: "KEYSTOM",
      tagline: "실시간 3D로 나만의 키보드 색을 조합하는 커스텀 키보드 커머스.",
      category: "Interactive Commerce · 2022",
      grad: "linear-gradient(140deg,#9B7BB8,#533C78)",
      icon: Keyboard,
      tags: ["Next.js", "Three.js", "GSAP", "GraphQL"],
      links: { github: "https://github.com/yhoon3002/KEYSTOM-client" },
      meta: [
        { k: "Role", v: "팀장 · Frontend" },
        { k: "Timeline", v: "2022.05 – 06 · 4주" },
        { k: "Status", v: "Completed" },
      ],
      overview: [
        "키보드 곳곳에 원하는 색을 입혀 나만의 키보드를 만들고 구매하는 커머스입니다. React 부트캠프 팀 프로젝트에서 팀장을 맡아 기획부터 개발까지 이끌었습니다.",
        "Next.js 프론트엔드에서 Three.js와 GSAP으로 색 조합을 실시간 3D로 미리보는 화면을 만들었고, Recoil로 상태를 관리하며 GraphQL(Apollo Client)로 백엔드와 통신했습니다.",
      ],
      features: [
        { icon: Palette, title: "3D 색 커스터마이징", desc: "원하는 색 조합을 실시간 3D로 미리보기." },
        { icon: Braces, title: "GraphQL 데이터 레이어", desc: "Apollo Client 기반의 백엔드 통신." },
        { icon: Users, title: "팀 리딩", desc: "팀장으로 기획과 협업 흐름을 조율." },
      ],
    },
  ],

  skills: [
    { cat: "Languages", items: ["TypeScript", "JavaScript", "Python"] },
    { cat: "Frontend", items: ["React", "Next.js", "Vue.js", "Vite", "Recoil", "MUI"] },
    { cat: "Backend", items: ["Django", "FastAPI", "Node.js", "MySQL", "MariaDB", "Redis"] },
    { cat: "3D & Realtime", items: ["Three.js", "GSAP", "Unity", "colyseus.js"] },
    { cat: "Data & AI", items: ["Tensorflow", "D3.js", "GraphQL", "Apollo Client"] },
    { cat: "Tools & Infra", items: ["Docker", "AWS", "Azure", "GitHub Actions", "Figma"] },
  ],

  experience: [
    {
      period: "2024.05 — 2024.11 · SK Networks Family AI Camp",
      role: "Team Member",
      desc: "AI 부트캠프에서 렌트카 데이터 시각화, 통합 OTT, 의료 AI 챗봇, 코드 자동생성 LLM까지 네 개의 풀스택 프로젝트를 완주했습니다. 프론트 전체를 혼자 맡으면서 백엔드 구축과 CI/CD 배포까지 직접 했어요.",
      tags: ["Vue.js", "Next.js", "Django", "Docker"],
    },
    {
      period: "2022.08 — 2024.01 · Wide Brain",
      role: "Researcher",
      desc: "메타버스 스타트업에서 자체 플랫폼의 React 프론트와 Unity 웹 임베드를 연구하고 디자인 시스템을 개선했습니다. Atomy·MiTech의 소개/관리자 페이지를 각각 5~7개월간 단독 개발했고, colyseus.js 실시간 멀티플레이 연구까지 폭넓게 다뤘어요.",
      tags: ["React", "Unity", "Node.js", "MariaDB"],
    },
    {
      period: "2022.03 — 2022.06 · Code.Camp",
      role: "Team Leader",
      desc: "React 기반 프론트엔드 부트캠프에서 팀장으로 KEYSTOM 프로젝트를 이끌었습니다. Three.js 3D 커스터마이징과 GraphQL 통신을 직접 구현했어요.",
      tags: ["Next.js", "Three.js", "GraphQL"],
    },
    {
      period: "2016.03 — 2022.07 · 한국항공대학교",
      role: "소프트웨어학과 · 학사",
      desc: "소프트웨어학과에서 학사 과정을 마치고 개발자 커리어를 시작했습니다.",
      tags: [],
    },
  ],
};
