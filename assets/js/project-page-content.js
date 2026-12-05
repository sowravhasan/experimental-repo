function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("'", "&#39;");
}

export function projectPicture(project, sizes = "(max-width: 760px) 100vw, 75vw") {
  return `<picture>
    <source data-theme-source="dark" type="image/avif" media="not all" srcset="${escapeHtml(project.darkImageBase)}-600.avif 600w, ${escapeHtml(project.darkImageBase)}-1200.avif 1200w" sizes="${escapeHtml(sizes)}">
    <source data-theme-source="dark" type="image/webp" media="not all" srcset="${escapeHtml(project.darkImageBase)}-600.webp 600w, ${escapeHtml(project.darkImageBase)}-1200.webp 1200w" sizes="${escapeHtml(sizes)}">
    <source data-theme-source="light" type="image/avif" media="all" srcset="${escapeHtml(project.imageBase)}-600.avif 600w, ${escapeHtml(project.imageBase)}-1200.avif 1200w" sizes="${escapeHtml(sizes)}">
    <source data-theme-source="light" type="image/webp" media="all" srcset="${escapeHtml(project.imageBase)}-600.webp 600w, ${escapeHtml(project.imageBase)}-1200.webp 1200w" sizes="${escapeHtml(sizes)}">
    <img src="${escapeHtml(project.image)}" data-theme-light-src="${escapeHtml(project.imageBase)}-1200.webp" data-theme-dark-src="${escapeHtml(project.darkImage)}" width="1200" height="750" loading="lazy" decoding="async" alt="${escapeHtml(project.alt)}">
  </picture>`;
}

export function renderProjectNavigation(projects) {
  return `<ul>${projects.map((project, index) => `<li><a href="#${escapeHtml(project.slug)}"><span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(project.title)}</a></li>`).join("")}</ul>`;
}

export function renderProjectSections(projects) {
  return projects.map((project, index) => {
    const previous = projects[index - 1];
    const next = projects[index + 1];
    const whatItDoes = project.whatItDoes.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const result = project.result
      ? `<div class="project-fact"><h3>Result</h3><p>${escapeHtml(project.result)}</p></div>`
      : "";

    return `
      <section class="project-detail reveal" id="${escapeHtml(project.slug)}" data-project-section aria-labelledby="${escapeHtml(project.slug)}-title">
        <p class="eyebrow">${escapeHtml(project.categoryLabel)} · ${String(index + 1).padStart(2, "0")} of ${String(projects.length).padStart(2, "0")}</p>
        <h2 id="${escapeHtml(project.slug)}-title">${escapeHtml(project.title)}</h2>
        <p class="project-detail-intro">${escapeHtml(project.cardLine)}</p>
        <ul class="tag-list project-detail-tags" aria-label="Project categories">${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
        <div class="project-detail-visit"><a class="button button-dark" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">View live project <span aria-hidden="true">↗</span></a></div>
        <button class="project-lightbox" type="button" data-lightbox aria-label="Enlarge image: ${escapeHtml(project.title)}">
          ${projectPicture(project)}
          <span>Enlarge image <span aria-hidden="true">↗</span></span>
        </button>
        <div class="project-detail-copy">
          <div class="project-fact"><h3>Overview</h3><p>${escapeHtml(project.overview)}</p></div>
          <div class="project-fact"><h3>Project goal</h3><p>${escapeHtml(project.projectGoal)}</p></div>
          <div class="project-fact"><h3>Who it serves</h3><p>${escapeHtml(project.targetAudience)}</p></div>
          <div class="project-fact"><h3>Visitor journey</h3><p>${escapeHtml(project.visitorJourney)}</p></div>
          <div class="project-fact"><h3>Delivery focus</h3><p>${escapeHtml(project.deliveryFocus)}</p></div>
          <div class="project-fact"><h3>What visitors can do</h3><ul>${whatItDoes}</ul></div>
          <div class="project-fact"><h3>My role</h3><p>${escapeHtml(project.role)}</p></div>
          ${result}
          <div class="project-actions">
            <a class="button button-outline" data-whatsapp-project="${escapeHtml(project.title)}" href="#contact">Discuss a similar project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <nav class="project-neighbors" aria-label="Project navigation">
          ${previous ? `<a href="#${escapeHtml(previous.slug)}"><span>Previous project</span>${escapeHtml(previous.title)}</a>` : "<span></span>"}
          ${next ? `<a href="#${escapeHtml(next.slug)}"><span>Next project</span>${escapeHtml(next.title)}</a>` : ""}
        </nav>
      </section>`;
  }).join("\n");
}
