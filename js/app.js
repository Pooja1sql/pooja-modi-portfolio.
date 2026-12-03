/* Content-driven portfolio renderer.
   Add projects in data/content.json and place their media in /projects/<id>/. */
(() => {
  "use strict";

  const CONTENT_URL = "data/content.json";
  const COPYRIGHT = "© 2026 Pooja Modi. All rights reserved. Content and code may not be reused without permission.";
  const app = document.getElementById("app");
  const $ = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const safeUrl = (value) => {
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : "";
    } catch { return ""; }
  };
  const addLink = (parent, label, href, className = "btn btn-secondary") => {
    const url = safeUrl(href);
    if (!url) return;
    const link = $("a", className, label);
    link.href = url;
    if (url.startsWith("http")) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    parent.append(link);
  };
  const section = (title, subtitle = "") => {
    const wrap = $("section", "section");
    const head = $("div", "section-heading");
    const titleEl = $("h2", "", title);
    head.append(titleEl);
    if (subtitle) head.append($("p", "", subtitle));
    wrap.append(head);
    return wrap;
  };
  const listItems = (items) => {
    const list = $("ul");
    (items || []).forEach(item => list.append($("li", "", item)));
    return list;
  };
  const badge = (label, variant = "") => $("span", `badge ${variant}`.trim(), label);
  const setMeta = (profile) => {
    const title = `${profile.name} | Data & BI Analyst`;
    const description = profile.summary || profile.headline || title;
    document.title = title;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = title;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim();
    const image = safeUrl(profile.photo);
    if (image) document.querySelector('meta[property="og:image"]').content = image;
  };
  const renderHeader = (profile) => {
    const brand = document.querySelector(".brand");
    brand.textContent = profile.name;
    brand.setAttribute("aria-label", `${profile.name} home`);
    document.querySelector(".nav-links").setAttribute("aria-label", "Main navigation");
    const navLabels = { home: "Home", projects: "Projects", about: "About", contact: "Contact" };
    document.querySelectorAll("[data-nav]").forEach(link => {
      link.textContent = navLabels[link.dataset.nav] || "";
    });
    document.getElementById("footer-copy").textContent = COPYRIGHT;
  };
  const renderHome = (data) => {
    const { profile, certifications, skills, projects } = data;
    const hero = $("section", "hero");
    const grid = $("div", "hero-grid");
    const intro = $("div");
    intro.append($("div", "eyebrow", profile.location));
    const h1 = $("h1");
    h1.append(document.createTextNode("Turning data into "));
    h1.append($("span", "", "clear decisions."));
    intro.append(h1, $("p", "lead headline", profile.headline));
    // Certifications highlighted in the hero
    const heroCerts = $("div", "hero-certs");
    heroCerts.append($("span", "hero-certs-label", "Microsoft Certified"));
    certifications.forEach(cert => {
      const pill = $("span", "badge gold", cert.code);
      if (cert.badge_image) { const img = $("img"); img.src = cert.badge_image; img.alt = ""; img.width = 26; pill.prepend(img); }
      heroCerts.append(pill);
    });
    if (profile.certifications_verify_url) {
      const v = $("a", "text-link verify-link", "Verify ↗"); v.href = profile.certifications_verify_url; v.target = "_blank"; v.rel = "noopener";
      heroCerts.append(v);
    }
    intro.append(heroCerts, $("p", "lead", profile.summary));
    const actions = $("div", "actions");
    addLink(actions, "Explore projects", "#projects", "btn btn-primary");
    addLink(actions, "LinkedIn", profile.linkedin);
    addLink(actions, "Contact", "#contact", "btn btn-gold");
    intro.append(actions);
    const photo = $("div", "hero-photo");
    if (profile.photo && safeUrl(profile.photo)) {
      const img = $("img"); img.src = profile.photo; img.alt = `${profile.name} profile photograph`;
      img.onerror = () => { photo.replaceChildren($("div", "photo-placeholder", "PM")); };
      photo.append(img);
    } else photo.append($("div", "photo-placeholder", "PM"));
    grid.append(intro, photo); hero.append(grid); app.append(hero);

    const certSection = section("Certifications", "Microsoft credentials supporting my data and analytics practice.");
    const certs = $("div", "grid");
    certifications.forEach(cert => {
      const item = $("article", "card cert-card");
      if (cert.badge_image) {
        const img = $("img"); img.src = cert.badge_image; img.alt = `${cert.code} badge`; img.width = 56;
        item.append(img);
      }
      item.append($("div", "cert-code", cert.code), $("strong", "", cert.name), $("p", "", cert.earned ? `Microsoft Certified · Earned ${cert.earned}` : "Microsoft Certified"));
      certs.append(item);
    });
    certSection.append(certs);
    if (profile.certifications_verify_url) {
      const verify = $("div", "actions");
      addLink(verify, "✓ Verify on Microsoft Learn", profile.certifications_verify_url, "btn btn-gold");
      certSection.append(verify);
    }
    app.append(certSection);

    const skillSection = section("Core skills", "Tools and methods used to prepare, model and communicate data.");
    const skillGrid = $("div", "grid");
    skills.slice(0, 6).forEach(skill => {
      const card = $("article", "card skill-card");
      card.append($("strong", "", skill.name), $("p", "", skill.level_text));
      skillGrid.append(card);
    });
    skillSection.append(skillGrid); app.append(skillSection);

    const projectSection = section("Selected projects", "A growing portfolio of practical data and BI work.");
    const cards = $("div", "grid");
    projects.slice(0, 3).forEach(project => cards.append(projectCard(project)));
    projectSection.append(cards);
    const more = $("div", "actions"); addLink(more, "View all projects", "#projects", "btn btn-primary");
    projectSection.append(more); app.append(projectSection);
  };
  const projectCard = (project) => {
    const card = $("article", "card project-card");
    card.append(badge(project.platform || "Project", "muted"));
    card.append($("h3", "", project.title));
    card.append($("p", "", project.one_line_result));
    const bottom = $("div", "card-bottom");
    if (project.status === "coming soon") bottom.append(badge("Coming soon", "gold"));
    const link = $("a", "text-link", "View project →");
    link.href = `#project/${encodeURIComponent(project.id)}`;
    bottom.append(link); card.append(bottom);
    return card;
  };
  const renderProjects = (data) => {
    const intro = section("Projects", "Practical analytics projects across construction, commercial intelligence, property and energy.");
    const grid = $("div", "grid");
    data.projects.forEach(project => grid.append(projectCard(project)));
    intro.append(grid); app.append(intro);
  };
  const addDetail = (parent, heading, value) => {
    if (!value) return;
    const block = $("section", "content-block");
    block.append($("h3", "", heading));
    if (Array.isArray(value)) block.append(listItems(value));
    else block.append($("p", "", value));
    parent.append(block);
  };
  const renderProject = (project) => {
    const top = section(project.title, project.one_line_result);
    top.append(badge(project.platform || "Platform", "muted"));
    if (project.status === "coming soon") top.append(badge("Coming soon", "gold"));
    app.append(top);

    const layout = $("div", "detail-grid");
    const main = $("div");
    addDetail(main, "Business problem", project.business_problem);
    addDetail(main, "Key decisions", project.key_decisions);
    addDetail(main, "Results", project.results && project.results.length ? project.results : "Project results will be published after the work is completed and validated.");
    addDetail(main, "What", project.summary_what);
    addDetail(main, "How", project.summary_how);
    addDetail(main, "Result", project.summary_result);
    const side = $("aside", "detail-panel");
    addDetail(side, "Stakeholder", project.stakeholder);
    addDetail(side, "My role", project.my_role);
    side.append($("h3", "", "Technology"));
    const tech = $("div", "tech-list");
    (project.tech_stack || []).forEach(item => tech.append(badge(item)));
    side.append(tech);
    layout.append(main, side); app.append(layout);

    const arch = section("Solution architecture");
    if (project.architecture_image) {
      const img = $("img", "architecture"); img.src = project.architecture_image;
      img.alt = `${project.title} architecture diagram`;
      img.onerror = () => { img.replaceWith($("div", "media-placeholder", "Architecture diagram will appear here when added to this project's folder.")); };
      arch.append(img);
    }
    app.append(arch);

    const gallerySection = section("Project screenshots");
    const gallery = $("div", "gallery");
    (project.screenshots || []).forEach((src, index) => {
      const img = $("img"); img.src = src; img.alt = `${project.title} screenshot ${index + 1}`;
      img.onerror = () => img.remove(); gallery.append(img);
    });
    if (!gallery.children.length) gallery.append($("div", "media-placeholder", "Watermarked project screenshots will be added here."));
    gallerySection.append(gallery); app.append(gallerySection);

    if (project.video_url) {
      const video = section("Project walkthrough");
      addLink(video, "Watch project video", project.video_url, "btn btn-primary"); app.append(video);
    }
    if (project.code_excerpt) {
      const code = section("Code excerpt");
      const pre = $("pre"); pre.textContent = project.code_excerpt.slice(0, 4000);
      code.append(pre); app.append(code);
    }
    const links = section("Project links");
    if (project.github_url) addLink(links, "View GitHub repository", project.github_url, "btn btn-secondary");
    if (!links.querySelector("a")) links.append($("p", "empty-note", "Repository link will be added when the project is ready to share."));
    app.append(links);
  };
  const renderAbout = (data) => {
    const profile = data.profile;
    const about = section("About", "A practical path from construction to data and business intelligence.");
    about.append($("p", "lead", profile.summary));
    about.append($("p", "", "Before moving into data and BI, I worked as a Quantity Surveyor and Project Cost Analyst, including with Downer as a Quantity Surveyor. That experience informs my interest in construction, cost, commercial and operational data."));
    const skills = $("div", "grid");
    data.skills.forEach(skill => {
      const card = $("article", "card skill-card");
      card.append($("strong", "", skill.name), $("p", "", skill.level_text)); skills.append(card);
    });
    about.append(skills); app.append(about);
    renderContact(data);
  };
  const renderContact = (data) => {
    const profile = data.profile;
    const contact = section("Contact", "For professional conversations, project discussions and opportunities.");
    const actions = $("div", "actions");
    addLink(actions, "Email Pooja", profile.email ? `mailto:${profile.email}` : "");
    addLink(actions, "LinkedIn", profile.linkedin);
    if (!actions.children.length) actions.append($("p", "empty-note", "Email and LinkedIn links will appear here once added to data/content.json."));
    contact.append(actions); app.append(contact);
  };
  const route = (data) => {
    app.replaceChildren();
    const hash = location.hash.replace(/^#\/?/, "");
    document.querySelectorAll("[data-nav]").forEach(link => {
      const active = (hash.split("/")[0] || "home") === link.dataset.nav;
      if (active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
    });
    if (!hash || hash === "home") renderHome(data);
    else if (hash === "projects") renderProjects(data);
    else if (hash === "about" || hash === "contact") renderAbout(data);
    else if (hash.startsWith("project/")) {
      const id = decodeURIComponent(hash.slice("project/".length));
      const project = data.projects.find(item => item.id === id);
      if (project) renderProject(project);
      else app.append($("p", "error", "This project could not be found."));
    } else renderHome(data);
    if (hash === "contact") document.getElementById("app").lastElementChild?.scrollIntoView({ behavior: "smooth" });
  };
  fetch(CONTENT_URL)
    .then(response => { if (!response.ok) throw new Error(`Could not load ${CONTENT_URL}`); return response.json(); })
    .then(data => {
      if (!data.profile || !Array.isArray(data.projects)) throw new Error("content.json is missing required profile or projects data.");
      setMeta(data.profile); renderHeader(data.profile);
      window.addEventListener("hashchange", () => route(data));
      route(data);
    })
    .catch(error => {
      app.append($("p", "error", `Portfolio content could not be loaded. ${error.message}`));
    });
})();
