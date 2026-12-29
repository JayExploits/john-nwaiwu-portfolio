(() => {
  const data = window.PORTFOLIO_CONTENT || {};
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const initiatives = Array.isArray(data.initiatives) ? data.initiatives : [];
  const posts = Array.isArray(data.posts) ? data.posts : [];
  const milestones = Array.isArray(data.milestones) ? data.milestones : [];
  const categories = data.projectCategories || [];
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const emptyState = (title, message) => `<div class="empty-state"><span class="empty-mark">✳</span><h3>${escapeHTML(title)}</h3><p>${escapeHTML(message)}</p></div>`;
  const projectGrid = document.getElementById("project-grid");
  const filterBox = document.getElementById("project-filters");
  let activeCategory = "All";

  function renderProjectFilters() {
    filterBox.innerHTML = ["All", ...categories].map(category => `<button class="filter-chip${category === activeCategory ? " active" : ""}" type="button" data-category="${escapeHTML(category)}" aria-pressed="${category === activeCategory}">${escapeHTML(category)}</button>`).join("");
  }
  function renderProjects() {
    const query = document.getElementById("project-search").value.trim().toLowerCase();
    const matched = projects.map((project, index) => ({ project, index })).filter(({ project }) => {
      const categoryMatch = activeCategory === "All" || project.category === activeCategory;
      const text = [project.title, project.summary, project.category, ...(project.tools || [])].join(" ").toLowerCase();
      return categoryMatch && text.includes(query);
    });
    projectGrid.innerHTML = matched.length ? matched.map(({ project, index }) => `<article class="project-card"><div class="project-card-top"><span class="project-category">${escapeHTML(project.category || "PROJECT")}</span><span class="project-status">${escapeHTML(project.status || "In progress")}</span></div><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.summary)}</p><div class="project-card-bottom"><button type="button" data-project="${index}">View project <span aria-hidden="true">↗</span></button><small>${escapeHTML(project.date || "")}</small></div></article>`).join("") : emptyState(projects.length ? "No matching projects" : "Your work, thoughtfully presented.", projects.length ? "Try a different search or category." : "Add approved project details to assets/content.js. The gallery, category filters and project detail views will update automatically.");
  }
  renderProjectFilters(); renderProjects();
  filterBox.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderProjectFilters(); renderProjects();
  });
  document.getElementById("project-search").addEventListener("input", renderProjects);

  const dialog = document.getElementById("project-dialog");
  const dialogContent = document.getElementById("dialog-content");
  projectGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-project]");
    if (!button) return;
    const project = projects[Number(button.dataset.project)];
    if (!project) return;
    const detail = (title, body) => body ? `<div class="dialog-detail"><h3>${title}</h3><p>${escapeHTML(body)}</p></div>` : "";
    dialogContent.innerHTML = `<span class="dialog-kicker">${escapeHTML(project.category || "PROJECT")} · ${escapeHTML(project.status || "")}</span><h2 id="dialog-title">${escapeHTML(project.title)}</h2><p class="dialog-summary">${escapeHTML(project.summary)}</p>${project.tools?.length ? `<div class="dialog-tags">${project.tools.map(tool => `<span>${escapeHTML(tool)}</span>`).join("")}</div>` : ""}${detail("The opportunity", project.problem)}${detail("My contribution", project.contribution)}${detail("Approach", project.approach)}${detail("Outcome", project.outcome)}${detail("What I learned", project.lessons)}`;
    dialog.showModal();
  });
  document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

  const initiativeGrid = document.getElementById("innovation-grid");
  initiativeGrid.innerHTML = initiatives.length ? initiatives.map((item, index) => {
    const stage = Math.max(0, Math.min(100, Number(item.stage) || 0));
    return `<article class="innovation-card"><span class="innovation-number">EXPLORATION / ${String(index + 1).padStart(2, "0")}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.summary)}</p><div class="progress-track" role="progressbar" aria-label="${escapeHTML(item.title)} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${stage}"><div class="progress-value" style="width:${stage}%"></div></div><div class="innovation-meta"><span>${escapeHTML(item.area || "")}</span><span>${escapeHTML(item.status || "Exploring")}</span></div></article>`;
  }).join("") : emptyState("Ideas in the making.", "Add a prototype, learning experiment or automation opportunity to assets/content.js when it is ready to share.");

  const skillsGrid = document.getElementById("skills-grid");
  skillsGrid.innerHTML = (data.skills || []).map(group => `<section class="skill-group"><h3>${escapeHTML(group.category)}</h3><div class="skill-list">${(group.items || []).map(skill => `<span class="skill-tag">${escapeHTML(skill)}</span>`).join("")}</div></section>`).join("");

  const timeline = document.getElementById("journey-timeline");
  timeline.innerHTML = milestones.length ? milestones.map(item => `<article class="timeline-item"><span class="timeline-date">${escapeHTML(item.date || "")}</span><div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p></div></article>`).join("") : emptyState("Your journey is still being written.", "Add verified career, learning or certification milestones to assets/content.js when you’re ready.");

  const postFilters = document.getElementById("post-filters");
  const postGrid = document.getElementById("insights-grid");
  let activeTopic = "All";
  function renderPosts() {
    const topics = ["All", ...new Set(posts.map(post => post.category).filter(Boolean))];
    postFilters.innerHTML = topics.map(topic => `<button class="filter-chip${topic === activeTopic ? " active" : ""}" type="button" data-topic="${escapeHTML(topic)}" aria-pressed="${topic === activeTopic}">${escapeHTML(topic)}</button>`).join("");
    const query = document.getElementById("post-search").value.trim().toLowerCase();
    const filtered = posts.filter(post => (activeTopic === "All" || post.category === activeTopic) && [post.title, post.summary, post.category].join(" ").toLowerCase().includes(query));
    postGrid.innerHTML = filtered.length ? filtered.map(post => `<article class="insight-card"><span class="card-date">${escapeHTML(post.date || "")}</span><h3>${escapeHTML(post.title)}</h3><p>${escapeHTML(post.summary)}</p><span>${escapeHTML(post.category || "NOTE")}</span></article>`).join("") : emptyState("Notes, when they’re useful.", posts.length ? "Try a different search or topic." : "Add a reflection or insight to assets/content.js to publish it here.");
  }
  renderPosts();
  postFilters.addEventListener("click", event => {
    const button = event.target.closest("[data-topic]");
    if (!button) return;
    activeTopic = button.dataset.topic; renderPosts();
  });
  document.getElementById("post-search").addEventListener("input", renderPosts);

  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) { nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); menuToggle.setAttribute("aria-label", "Open navigation"); }
  });

  const themeToggle = document.getElementById("theme-toggle");
  try { if (localStorage.getItem("portfolio-theme") === "light") document.body.classList.add("light-theme"); } catch (_) { /* Theme preference is optional. */ }
  themeToggle.addEventListener("click", () => {
    const light = document.body.classList.toggle("light-theme");
    try { localStorage.setItem("portfolio-theme", light ? "light" : "dark"); } catch (_) { /* Theme preference is optional. */ }
    themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  });
  document.getElementById("year").textContent = String(new Date().getFullYear());
  const backTop = document.getElementById("back-top");
  window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 500), { passive: true });
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
  } else document.querySelectorAll(".reveal").forEach(element => element.classList.add("is-visible"));
})();
