// group: 관리 카테고리 / categories: 프로젝트 특성 태그
// recentOrder: 상단 최근 작업 노출 순서. 날짜 미확인 프로젝트의 날짜를 추정하지 않는다.
export const projectGroups = [
  { id: "est-camp", label: "이스트캠프" },
  { id: "game", label: "게임" },
];

export const projects = [
  {
    id: "pss-ai-editor",
    image: "./images/projects/pss-ai-editor.png",
    alt: "PSS AI 전략 에디터의 시설·크루 목록과 함선 배치 편집 화면",
    detailPagePath: "#/projects/pss-ai-editor",
    detailStatus: "draft",
    liveUrl: "https://pss-ai-editor-note.vercel.app/",
    group: "game",
    recentOrder: 1,
    title: "PSS AI 전략 에디터",
    desc: "Pixel Starships의 조건부 행동 규칙과 함선 배치를 편집하는 개인 웹 도구입니다. AI 규칙 표, 이미지 위 시설·크루 배치, 자동 저장과 JSON 백업을 지원합니다.",
    categories: ["개인 도구", "전략 편집"],
    techStack: ["React", "TypeScript", "SVG", "IndexedDB"],
    repositoryPrivate: true,
  },
  {
    id: "pss-dps-calculator",
    image: "./images/projects/pss-dps-calculator.png",
    alt: "PSS DPS 계산기의 피해 유형별 합계와 설치 시설 입력 화면",
    detailPagePath: "#/projects/pss-dps-calculator",
    detailStatus: "draft",
    liveUrl: "https://pss-dps-calculator.vercel.app/",
    group: "game",
    recentOrder: 2,
    title: "PSS DPS 계산기",
    desc: "Pixel Starships의 시설·탄약·전력·크루·부스터 조건별 DPS를 비교하는 개인 웹 도구입니다. 스탯별 변화 그래프와 함선 전체의 피해 유형별 합계를 제공합니다.",
    categories: ["개인 도구", "전투 분석"],
    techStack: ["React", "Vite", "JavaScript"],
    repositoryPrivate: true,
  },
  {
    id: "est-camp",
    role: "팀장",
    teamSize: 6,
    group: "est-camp",
    title: "Project_1_My_EST_Camp",
    desc: "이스트캠프 1차 · 6인 팀 프로젝트에서 팀장을 맡았습니다. 공통 레이아웃과 지원 섹션을 제작한 HTML·CSS 사이트입니다.",
    image: "./images/project_1_my_est_camp.png",
    alt: "Project_1_My_EST_Camp 스크린샷",

    categories: ["project", "frontend", "responsive", "team"],
    isWip: false,
    detailPagePath: "#/projects/est-camp",
    detailStatus: "draft",

    techStack: ["HTML", "CSS"],
    startAt: "2026-04-28",
    completedAt: "2026-05-12",

    relativeUrl: "/my-EST_FE_13_1st_Project/",
    liveUrl: "https://raspbsb.github.io/my-EST_FE_13_1st_Project/",
    githubUrl: "https://github.com/raspbsb/my-EST_FE_13_1st_Project",
  },

  {
    id: "rounz",
    group: "est-camp",
    title: "Project_2_My_ROUNZ_Shop",
    desc: "오르미 프론트엔드 13기 2차 프로젝트 : ROUNZ 리뉴얼. javaScript 프론트엔드 데이터 기반 동적 웹사이트",
    image: "./images/project_2_my_rounz_shop.png",
    alt: "Project_2_My_ROUNZ_Shop 스크린샷",

    categories: ["project", "frontend", "responsive", "team"],
    isWip: false,
    detailPagePath: "#/projects/rounz",

    techStack: ["HTML", "SCSS", "JavaScript"],
    startAt: "2026-05-29",
    completedAt: "2026-06-19",

    relativeUrl: "/my-EST_FE_13_2nd_Project/",
    liveUrl: "https://raspbsb.github.io/my-EST_FE_13_2nd_Project/",
    githubUrl: "https://github.com/raspbsb/my-EST_FE_13_2nd_Project",
  },

  {
    id: "portfolio-plus",
    role: "팀장",
    teamSize: 5,
    group: "est-camp",
    title: "Portfolio+",
    desc: "이스트캠프 3차 · 5인 팀 프로젝트에서 팀장을 맡았습니다. 포트폴리오 등록·탐색과 GitHub 기반 AI 분석을 제공하는 React·Vite 서비스입니다.",
    image: "./images/projects/portfolio-plus.png",
    alt: "Portfolio+의 추천 포트폴리오와 전체 프로젝트 갤러리 화면",

    categories: ["project", "frontend", "responsive", "team"],
    isWip: false,
    recentOrder: 3,
    detailPagePath: "#/projects/portfolio-plus",
    detailStatus: "draft",

    techStack: ["React", "Vite", "MUI", "Supabase"],
    startAt: "2026-07-15",
    completedAt: "2026-08-21",

    relativeUrl: "",
    liveUrl: "https://est-fe-13-3rd-project-inky.vercel.app/",
    githubUrl: "https://github.com/raspbsb/EST_FE_13_3rd_Project",
  },

  {
    id: "est-shop",
    group: "est-camp",
    title: "EST_SHOP",
    desc: "비동기 데이터 렌더링 / 로컬스토리지 활용 연습 : 가상의 브랜드 EST_SHOP. HTML / CSS / js",
    image: "./images/EST_SHOP.png",
    alt: "EST_SHOP 스크린샷",

    categories: ["practice", "frontend"],
    isWip: false,
    detailPagePath: "",

    techStack: ["HTML", "SCSS", "JavaScript"],
    startAt: "2026-04-17",
    completedAt: undefined,

    relativeUrl: "/EST_SHOP/",
    liveUrl: "https://raspbsb.github.io/EST_SHOP/",
    githubUrl: "https://github.com/raspbsb/EST_SHOP",
  },

  {
    id: "ltljrnl",
    group: "est-camp",
    title: "LTLJRNL",
    desc: "디자인 참조 코딩 연습 : 가상의 브랜드 LTLJRNL(리틀저널). HTML / CSS / js",
    image: "./images/ltljrnl.png",
    alt: "LTLJRNL 스크린샷",

    categories: ["practice", "frontend"],
    isWip: false,
    detailPagePath: "",

    techStack: ["HTML", "SCSS", "JavaScript"],
    startAt: "2026-04-17",
    completedAt: undefined,

    relativeUrl: "/LTLJRNL/",
    liveUrl: "https://raspbsb.github.io/LTLJRNL/",
    githubUrl: "https://github.com/raspbsb/LTLJRNL",
  },

  {
    id: "acme",
    group: "est-camp",
    title: "ACME",
    desc: "디자인 참조 코딩 연습 : 가상의 브랜드 ACME. HTML / CSS / js",
    image: "./images/acme.png",
    alt: "ACME 스크린샷",

    categories: ["practice", "frontend"],
    isWip: false,
    detailPagePath: "",

    techStack: ["HTML", "SCSS", "JavaScript"],
    startAt: "2026-04-24",
    completedAt: undefined,

    relativeUrl: "/ACME/",
    liveUrl: "https://raspbsb.github.io/ACME/",
    githubUrl: "https://github.com/raspbsb/ACME",
  },

  {
    id: "javascript-ex",
    group: "est-camp",
    title: "javascript_ex",
    desc: "javascript 활용 연습 : 문법부터 디자인 참조 코딩, 라이브러리 활용, 모듈화까지.",
    image: "./images/javascript_ex.png",
    alt: "javascript_ex 스크린샷",

    categories: ["study", "frontend"],
    isWip: false,
    detailPagePath: "",

    techStack: ["HTML", "SCSS", "JavaScript"],
    startAt: "2026-05-13",
    completedAt: undefined,

    relativeUrl: "/javascript_ex/",
    liveUrl: "https://raspbsb.github.io/javascript_ex/",
    githubUrl: "https://github.com/raspbsb/javascript_ex",
  },

  {
    id: "dynamic-web-api",
    group: "est-camp",
    title: "Dynamic_Web_API",
    desc: "동적 웹 페이지 구현 연습 : 외부 API 활용, Cookie, fetch와 DOM 조작 중심.",
    image: "./images/dynamic_web_api.png",
    alt: "Dynamic_Web_API 스크린샷",

    categories: ["study", "frontend", "api"],
    isWip: false,
    detailPagePath: "",

    techStack: ["HTML", "SCSS", "JavaScript"],
    startAt: "2026-05-21",
    completedAt: undefined,

    relativeUrl: "/Dynamic_Web_API/",
    liveUrl: "https://raspbsb.github.io/Dynamic_Web_API/",
    githubUrl: "https://github.com/raspbsb/Dynamic_Web_API",
  },
];
