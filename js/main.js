// ─────────────────────────────────────────
// main.js
// ─────────────────────────────────────────

import { projects, projectGroups } from "./data/projects.js";
import { renderProjectCards } from "./modules/renderProjectCards.js";
import { initProjectRouter } from "./modules/projectRouter.js";

// ── 다크모드 토글 ─────────────────────────

const THEME_KEY = "theme";
const DARK = "dark";
const LIGHT = "light";

const themeToggleBtn = document.querySelector(".theme-toggle");
const themeIcon = themeToggleBtn.querySelector(".material-icons");

// 저장된 테마 또는 시스템 설정으로 초기화
function getInitialTheme() {
  let saved;
  try { saved = localStorage.getItem(THEME_KEY); } catch { /* 저장 제한 시 시스템 테마 사용 */ }
  if (saved) return saved;

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? DARK : LIGHT;
}

function applyTheme(theme) {
  document.body.setAttribute("data-theme", theme);

  themeIcon.textContent = theme === DARK ? "light_mode" : "dark_mode";

  themeToggleBtn.setAttribute("aria-label", theme === DARK ? "라이트모드 전환" : "다크모드 전환");

  try { localStorage.setItem(THEME_KEY, theme); } catch { /* 저장 제한 시 현재 화면에만 적용 */ }
}

function toggleTheme() {
  const current = document.body.getAttribute("data-theme");

  applyTheme(current === DARK ? LIGHT : DARK);
}

// 초기 실행
applyTheme(getInitialTheme());

themeToggleBtn.addEventListener("click", toggleTheme);

// ── 프로젝트 카드 렌더링 ─────────────────

// 동일한 카드 컴포넌트를 지정 순서의 두 목록에 사용한다.
renderProjectCards(projects.filter(project => project.group === "team"), document.querySelector("#teamProjectList"));
renderProjectCards(projects.filter(project => project.group === "personal"), document.querySelector("#personalProjectList"));
initProjectRouter(projects, projectGroups);
