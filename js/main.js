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

const projectList = document.querySelector("#projectList");

const recentList = document.querySelector("#recentProjectList");
const filters = document.querySelector("#projectFilters");
const count = document.querySelector("#projectCount");
const empty = document.querySelector("#projectEmpty");

const recentProjects = projects
  .filter(project => Number.isFinite(project.recentOrder))
  .sort((a, b) => a.recentOrder - b.recentOrder)
  .slice(0, 3);
renderProjectCards(recentProjects, recentList);

const groups = [{ id: "all", label: "전체" }, ...projectGroups];
groups.forEach(group => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "project-filter";
  button.dataset.group = group.id;
  button.setAttribute("aria-controls", "projectList");
  const total = projects.filter(project => group.id === "all" || project.group === group.id).length;
  button.textContent = `${group.label} (${total})`;
  button.addEventListener("click", () => selectGroup(group.id));
  filters.append(button);
});

function selectGroup(groupId) {
  const selected = projects.filter(project => groupId === "all" || project.group === groupId);
  filters.querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.group === groupId));
  });
  renderProjectCards(selected, projectList);
  count.textContent = `${groups.find(group => group.id === groupId).label} · ${selected.length}개 프로젝트`;
  empty.hidden = selected.length > 0;
}

selectGroup("all");
initProjectRouter(projects, projectGroups);
