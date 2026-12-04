import assert from "node:assert/strict";
import test from "node:test";
import { projects } from "./content.js";
import { renderProjectNavigation, renderProjectSections } from "./project-page-content.js";

test("renders a navigation link and detail section for every project", () => {
  const navigation = renderProjectNavigation(projects);
  const sections = renderProjectSections(projects);

  assert.equal((navigation.match(/<a href="#/g) || []).length, projects.length);
  assert.equal((sections.match(/data-project-section/g) || []).length, projects.length);
  for (const project of projects) {
    assert.match(navigation, new RegExp(`href="#${project.slug}"`));
    assert.match(sections, new RegExp(`id="${project.slug}"`));
    assert.ok(sections.includes(project.title));
  }
});

test("escapes project content before rendering it into HTML", () => {
  const unsafeProject = {
    ...projects[0],
    title: '<script>alert("x")</script>'
  };
  const sections = renderProjectSections([unsafeProject]);

  assert.ok(sections.includes("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;"));
  assert.ok(!sections.includes("<script>"));
});
