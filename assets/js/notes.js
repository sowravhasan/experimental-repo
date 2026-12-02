import { notes } from "./content.js";

const slug = window.location.pathname.split("/").filter(Boolean).pop().replace(/\.html$/, "");
const article = notes[slug];
const root = document.querySelector("#note-content");

if (!article) {
  window.location.replace("/404.html");
} else {
  document.title = `${article.title} | Notes | Sowrav Hasan`;
  root.innerHTML = `
    <header class="case-hero">
      <p class="eyebrow">${article.category} · ${article.date}</p>
      <h1 class="subpage-title">${article.title}</h1>
      <p class="article-intro">${article.intro}</p>
    </header>
    <article class="article-content">
      <p class="article-placeholder">Starter post template. Review and replace this draft before publishing.</p>
      ${article.sections.map(([heading, copy]) => `<section><h2>${heading}</h2><p>${copy}</p></section>`).join("")}
      <p><a class="text-link" href="/#notes">Back to notes <span aria-hidden="true">↗</span></a></p>
    </article>`;
}
document.querySelector("#current-year").textContent = new Date().getFullYear();
