import { projectGroups } from "../data/projects.js";

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function projectLink(url, label, external = false) {
  const link = element("a", "btn-badge btn-badge--outline", label);
  link.href = url;
  if (external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
}

export function renderProjectCards(projects, target) {
  const frag = document.createDocumentFragment();
  projects.forEach(project => {
    const card = element("li", `project-card${project.isWip ? " project-card--wip" : ""}`);
    const header = element("div", "project-card__header");
    const detailState = !project.detailPagePath ? "none" : ["outline", "draft"].includes(project.detailStatus) ? project.detailStatus : "ready";
    const detailLabels = { none: "상세 없음", outline: "상세 구성 중", draft: "상세 초안", ready: "상세 작성됨" };
    header.append(element("span", `project-card__detail-status project-card__detail-status--${detailState}`, detailLabels[detailState]));
    header.append(element("span", "project-card__icon-badge",
      projectGroups.find(group => group.id === project.group)?.label || "프로젝트"));
    card.append(header);
    const thumbnail = element(project.detailPagePath ? "a" : "div", "project-card__thumbnail");
    if (project.detailPagePath) {
      thumbnail.href = project.detailPagePath;
      thumbnail.classList.add("project-card__thumbnail--link");
      thumbnail.setAttribute("aria-label", `${project.title} 상세 보기`);
    }
    if (project.image && !project.image.endsWith("default.png")) {
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.alt || project.title;
      img.loading = "lazy";
      thumbnail.append(img);
    } else {
      thumbnail.classList.add("project-card__thumbnail--text");
      if (!project.detailPagePath) thumbnail.setAttribute("aria-hidden", "true");
      thumbnail.append(element("span", "", project.title));
    }
    if (project.detailPagePath) {
      const hint = element("span", "project-card__thumbnail-hint", "자세히 보기");
      hint.setAttribute("aria-hidden", "true");
      thumbnail.append(hint);
    }
    card.append(thumbnail);
    const body = element("div", "project-card__body");
    const tags = element("div", "project-card__categories project-card__links");
    (project.categories || []).forEach(category => {
      tags.append(element("span", "project-card__category btn-badge btn-badge--outline", category));
    });
    body.append(tags);
    const title = element("h3", "project-card__title");
    if (project.detailPagePath) {
      const link = element("a", "", project.title);
      link.href = project.detailPagePath;
      title.append(link);
    } else {
      title.textContent = project.title;
    }
    body.append(title, element("p", "project-card__desc", project.desc));
    if (project.techStack?.length) {
      body.append(element("p", "project-card__stack", project.techStack.join(" · ")));
    }
    card.append(body);
    const footer = element("div", "project-card__footer");
    const links = element("div", "project-card__links");
    if (project.detailPagePath) links.append(projectLink(project.detailPagePath, "상세 보기"));
    if (!project.isWip && project.liveUrl && project.liveUrl !== "#") {
      links.append(projectLink(project.liveUrl, "사이트 보기", true));
    }
    if (!project.repositoryPrivate && project.githubUrl && project.githubUrl !== "#") {
      links.append(projectLink(project.githubUrl, "GitHub", true));
    }
    if (project.repositoryPrivate) {
      links.append(element("span", "project-card__notice", "비공개 저장소"));
    }
    if (!links.childElementCount) {
      links.append(element("span", "project-card__notice", "프로젝트 소개"));
    }
    footer.append(links);
    card.append(footer);
    frag.append(card);
  });
  target.replaceChildren(frag);
}
