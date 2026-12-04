import { projectDetails } from "../data/projectDetails.js";

// 정적 호스팅에서도 새로고침과 직접 접근이 가능한 해시 라우팅.
function node(tag, className, text) {
  const result = document.createElement(tag);
  result.className = className;
  if (text) result.textContent = text;
  return result;
}

function link(href, text, external = false) {
  const result = node("a", "portfolio-detail__link", text);
  result.href = href;
  if (external) {
    result.target = "_blank";
    result.rel = "noopener noreferrer";
  }
  return result;
}

const sections = [
  { id: "overview", title: "프로젝트 개요", hint: "프로젝트를 시작한 배경과 해결하려던 문제를 정리할 예정입니다." },
  { id: "features", title: "주요 기능", hint: "핵심 기능과 사용 흐름을 화면과 함께 정리할 예정입니다." },
  { id: "contribution", title: "담당 역할과 기여", hint: "직접 담당한 범위와 구현·검토 내용을 정리할 예정입니다." },
  { id: "retrospective", title: "문제 해결과 회고", hint: "개발 과정의 문제, 해결 방법과 배운 점을 정리할 예정입니다." },
];

function renderDetail(project, groups) {
  const detailData = projectDetails[project.id];
  const pageSections = detailData
    ? Object.entries(detailData.sections).map(([id, data]) => ({ ...sections.find(section => section.id === id), id, ...data }))
    : sections;
  const fragment = document.createDocumentFragment();
  const back = link("#/", "프로젝트 목록");
  back.classList.add("portfolio-detail__back");
  fragment.append(back);

  const hero = node("header", "portfolio-detail__hero");
  hero.append(node("p", "portfolio-detail__eyebrow", groups.find(group => group.id === project.group)?.label));
  const heading = node("h1", "portfolio-detail__title", project.title);
  heading.tabIndex = -1;
  hero.append(heading, node("p", "portfolio-detail__intro", project.desc));
  if (project.detailStatus === "draft") {
    hero.append(node("p", "portfolio-detail__draft", "상세 초안 · GitHub 코드와 작업 기록을 바탕으로 정리했습니다."));
  }
  const actions = node("div", "portfolio-detail__actions");
  (project.resultLinks || []).forEach(item => actions.append(link(item.url, item.label, true)));
  if (project.liveUrl) actions.append(link(project.liveUrl, "사이트 보기", true));
  if (project.githubUrl && !project.repositoryPrivate) actions.append(link(project.githubUrl, "GitHub", true));
  hero.append(actions);
  fragment.append(hero);

  const meta = node("dl", "portfolio-detail__meta");
  const fields = [
    ["배정호 역할", project.role],
    ["기술 스택", project.techStack?.join(" · ") || "추후 정리"],
    ["기간", project.periodLabel || detailData?.periodLabel || (project.startAt && project.completedAt ? `${project.startAt} ~ ${project.completedAt}` : "전체 기간 미확정")],
  ];
  fields.forEach(([label, value]) => {
    const item = node("div", "portfolio-detail__meta-item");
    item.append(node("dt", "", label), node("dd", "", value));
    meta.append(item);
  });
  fragment.append(meta);

  const figure = node("figure", "portfolio-detail__preview");
  const imageLink = link(project.image, "", true);
  imageLink.setAttribute("aria-label", `${project.title} 스크린샷 원본 보기`);
  const image = node("img", "");
  image.src = project.image;
  image.alt = project.alt;
  imageLink.append(image);
  figure.append(imageLink, node("figcaption", "", project.previewCaption || "프로젝트 화면 · 이미지를 누르면 원본을 볼 수 있습니다."));
  fragment.append(figure);

  const layout = node("div", "portfolio-detail__layout");
  const nav = node("nav", "portfolio-detail__nav");
  nav.setAttribute("aria-label", "상세 페이지 목차");
  nav.append(node("p", "portfolio-detail__nav-title", "프로젝트 이야기"));
  const content = node("div", "portfolio-detail__content");
  pageSections.forEach(section => {
    const sectionData = detailData?.sections[section.id];
    const sectionTitle = sectionData?.title || section.title;
    const anchor = link(`${project.detailPagePath}/${section.id}`, sectionTitle);
    nav.append(anchor);
    const block = node("section", "portfolio-detail__section");
    block.id = `detail-${section.id}`;
    block.setAttribute("aria-labelledby", `detail-${section.id}-title`);
    const title = node("h2", "", sectionTitle);
    title.id = `detail-${section.id}-title`;
    block.append(title);
    if (sectionData?.description) block.append(node("p", "portfolio-detail__section-description", sectionData.description));
    const isRoles = sectionData?.layout === "roles";
    const articles = node("div", isRoles ? "portfolio-detail__role-grid" : "portfolio-detail__articles");
    if (isRoles) block.classList.add("portfolio-detail__section--roles");
    if (sectionData?.blocks?.length) {
      sectionData.blocks.forEach(item => {
        const article = node("article", isRoles ? "portfolio-detail__role-card" : "portfolio-detail__article");
        if (item.title) article.append(node("h3", "", item.title));
        (item.paragraphs || []).forEach(text => article.append(node("p", "", text)));
        if (item.bullets?.length) {
          const list = node("ul", "portfolio-detail__bullets");
          item.bullets.forEach(text => list.append(node("li", "", text)));
          article.append(list);
        }
        if (item.definitions?.length) {
          const definitions = node("dl", "portfolio-detail__definitions");
          item.definitions.forEach(({ term, description }) => {
            const row = node("div", "");
            row.append(node("dt", "", term), node("dd", "", description));
            definitions.append(row);
          });
          article.append(definitions);
        }
        (item.images || []).forEach(({ src, alt }) => {
          const imageLink = link(src, "", true);
          imageLink.classList.add("portfolio-detail__content-image");
          imageLink.setAttribute("aria-label", `${alt} 원본 보기`);
          const image = node("img", "");
          image.src = src;
          image.alt = alt;
          image.loading = "lazy";
          imageLink.append(image);
          article.append(imageLink);
        });
        articles.append(article);
      });
      block.append(articles);
    } else {
      const placeholder = node("div", "portfolio-detail__placeholder");
      placeholder.append(node("span", "portfolio-detail__status", "내용 준비 중"), node("p", "", section.hint));
      block.append(placeholder);
    }
    content.append(block);
  });
  layout.append(nav, content);
  fragment.append(layout);
  if (detailData?.references?.length) {
    const references = node("aside", "portfolio-detail__references");
    references.setAttribute("aria-label", "관련 코드와 작업 기록");
    references.append(node("h2", "", "관련 코드와 작업 기록"));
    const referenceLinks = node("div", "portfolio-detail__actions");
    detailData.references.forEach(reference => referenceLinks.append(link(reference.url, reference.label, true)));
    references.append(referenceLinks);
    fragment.append(references);
  }
  fragment.append(link("#/", "모든 프로젝트 보기"));
  return fragment;
}

export function initProjectRouter(projects, groups) {
  const index = document.querySelector("#projectIndex");
  const detail = document.querySelector("#projectDetail");
  const description = document.querySelector('meta[name="description"]');
  const originalDescription = description.content;
  let currentProjectId = null;
  let listScrollY = 0;
  let returnFocus = null;

  function route() {
    const hash = window.location.hash;
    const isDetail = hash.startsWith("#/projects/");
    if (!isDetail) {
      const wasDetail = !detail.hidden;
      index.hidden = false;
      detail.hidden = true;
      currentProjectId = null;
      document.title = "배정호 | 웹 프론트엔드 개발";
      description.content = originalDescription;
      if (wasDetail) {
        window.scrollTo(0, listScrollY);
        returnFocus?.focus({ preventScroll: true });
      }
      return;
    }

    if (detail.hidden) {
      listScrollY = window.scrollY;
      returnFocus = index.contains(document.activeElement) ? document.activeElement : null;
    }
    index.hidden = true;
    detail.hidden = false;
    const canonicalHash = hash.replace(/^#\/projects\/(pss-ai-editor|pss-dps-calculator)(?=\/|$)/, "#/projects/pixel-starships");
    const match = canonicalHash.match(/^#\/projects\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/);
    const project = match && projects.find(item => item.id === match[1]
      && item.detailPagePath === `#/projects/${match[1]}`
      && (!match[2] || projectDetails[item.id]?.sections[match[2]]));
    if (!project) {
      detail.replaceChildren(node("h1", "portfolio-detail__title", "프로젝트를 찾을 수 없습니다"), link("#/", "프로젝트 목록으로 돌아가기"));
      document.title = "프로젝트를 찾을 수 없습니다 | Raspbsb Portfolio";
      currentProjectId = null;
      window.scrollTo(0, 0);
      return;
    }

    if (currentProjectId !== project.id) {
      detail.replaceChildren(renderDetail(project, groups));
      currentProjectId = project.id;
      document.title = `${project.title} | Raspbsb Portfolio`;
      description.content = project.desc;
    }
    if (match[2]) {
      const section = document.getElementById(`detail-${match[2]}`);
      section.scrollIntoView({ block: "start" });
      const heading = section.querySelector("h2");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
      detail.querySelector("h1").focus({ preventScroll: true });
    }
  }

  window.addEventListener("hashchange", route);
  route();
}
