/* ==========================================================================
   JOMIBUSA — Portfolio Interactive Controller
   ========================================================================== */

(() => {
  const APP_IMAGES = {
    locki: "assets/images/apps/locki.png",
    murloc: "assets/images/apps/murloc.png",
    touche: "assets/images/apps/touche.png",
    cinewizard: "assets/images/apps/cinewizard.jpg",
    instachat: "assets/images/apps/instachat.png"
  };

  const APP_ICONS = {
    lock: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg>`,
    gamepad: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`,
    touch: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21"/><line x1="3" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21" y2="12"/></svg>`,
    film: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`,
    chat: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`
  };

  function renderAppIcon(app, variant = "stage") {
    if (APP_IMAGES[app.id]) {
      const shapeClass = app.id === "cinewizard" ? " is-circle" : "";
      const sizeClass = variant === "modal" ? "modal-icon-img" : "app-stage-img";
      return `<img src="${APP_IMAGES[app.id]}" alt="${app.name} icon" class="${sizeClass}${shapeClass}" loading="lazy" />`;
    }
    return APP_ICONS[app.iconType] || APP_ICONS.touch;
  }

  let currentLang = localStorage.getItem("jomibusa_lang") || "es";
  let currentFilter = "all";
  let activeExpId = "cub3pay";
  let toastTimeout = null;

  const appsGrid = document.getElementById("appsGrid");
  const appFilters = document.getElementById("appFilters");
  const expTabs = document.getElementById("expTabs");
  const expDetail = document.getElementById("expDetail");
  const eduGrid = document.getElementById("eduGrid");
  const stackGrid = document.getElementById("stackGrid");
  const navCvBtn = document.getElementById("navCvBtn");
  const appModal = document.getElementById("appModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  const toastEl = document.getElementById("toast");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  function getData() {
    return PORTFOLIO_DATA[currentLang] || PORTFOLIO_DATA.es;
  }

  function trackEvent(eventName, params = {}) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
  }

  function applyStaticTranslations() {
    const data = getData();
    document.documentElement.lang = currentLang;
    document.title = data.metaTitle;
    if (navCvBtn) navCvBtn.href = data.cvFile;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (data.ui[key]) {
        el.textContent = data.ui[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function renderApps() {
    const data = getData();
    const filtered =
      currentFilter === "all"
        ? data.apps
        : data.apps.filter((app) => app.category === currentFilter);

    appsGrid.innerHTML = filtered
      .map((app) => {
        const featuredClass = app.featured && currentFilter === "all" ? "featured" : "";
        return `
          <article class="bento-card app-card ${featuredClass}">
            <div class="app-stage">
              <span class="category-pill app-stage-badge">${app.categoryLabel}</span>
              ${renderAppIcon(app, "stage")}
            </div>

            <div class="app-card-body">
              <div>
                <h3 class="app-title">${app.name}</h3>
                <p class="app-summary">${app.summary}</p>
              </div>

              <div>
                <div class="tag-list" style="margin-bottom: 18px;">
                  ${app.tech
                    .slice(0, 4)
                    .map((t) => `<span class="tech-pill">${t}</span>`)
                    .join("")}
                </div>

                <div class="app-actions">
                  <button type="button" class="btn btn-sm btn-secondary app-detail-trigger" data-app-id="${app.id}">
                    ${data.ui["apps.detailsBtn"]}
                  </button>
                  <a href="${app.playUrl}" target="_blank" rel="noopener noreferrer" class="app-link-inline">
                    ${data.ui["apps.playBtn"]}
                  </a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    appsGrid.querySelectorAll(".app-detail-trigger").forEach((btn) => {
      btn.addEventListener("click", () => openAppModal(btn.dataset.appId));
    });

    appsGrid.querySelectorAll(".app-link-inline").forEach((link) => {
      link.addEventListener("click", () => {
        const card = link.closest(".app-card");
        const appName = card ? card.querySelector(".app-title")?.textContent : "unknown";
        trackEvent("google_play_click", { app_name: appName, source: "card" });
      });
    });
  }

  function openAppModal(appId) {
    const data = getData();
    const app = data.apps.find((a) => a.id === appId);
    if (!app) return;

    trackEvent("app_modal_open", { app_id: app.id, app_name: app.name });

    modalBody.innerHTML = `
      <div class="modal-app-header">
        <div class="app-icon-box modal-icon-box" aria-hidden="true">
          ${renderAppIcon(app, "modal")}
        </div>
        <div>
          <h3 class="modal-app-title" id="modalTitle">${app.name}</h3>
          <div class="modal-package mono-accent">${app.packageId}</div>
        </div>
      </div>

      <p class="modal-desc">${app.description}</p>

      <span class="modal-section-label mono-accent">${data.ui["apps.modalFeatures"]}</span>
      <ul class="modal-features">
        ${app.features.map((f) => `<li>${f}</li>`).join("")}
      </ul>

      <span class="modal-section-label mono-accent">${data.ui["apps.modalTech"]}</span>
      <div class="tag-list">
        ${app.tech.map((t) => `<span class="tech-pill">${t}</span>`).join("")}
      </div>

      <div class="modal-footer">
        <a href="${app.playUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary modal-play-cta">
          ${data.ui["apps.modalOpenPlay"]} ↗
        </a>
      </div>
    `;

    const modalPlayCta = modalBody.querySelector(".modal-play-cta");
    if (modalPlayCta) {
      modalPlayCta.addEventListener("click", () => {
        trackEvent("google_play_click", { app_name: app.name, source: "modal" });
      });
    }

    appModal.classList.add("open");
    appModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeAppModal() {
    appModal.classList.remove("open");
    appModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderExperience() {
    const data = getData();

    expTabs.innerHTML = data.experience
      .map((item) => {
        const isActive = item.id === activeExpId;
        return `
          <button
            type="button"
            class="exp-tab-btn ${isActive ? "active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-exp-id="${item.id}"
          >
            <span class="exp-tab-period">${item.period}</span>
            <span class="exp-tab-company">${item.company}</span>
            <span class="exp-tab-role">${item.role}</span>
          </button>
        `;
      })
      .join("");

    expTabs.querySelectorAll(".exp-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExpId = btn.dataset.expId;
        renderExperience();
      });
    });

    const active = data.experience.find((e) => e.id === activeExpId) || data.experience[0];
    expDetail.innerHTML = `
      <div class="exp-detail-header">
        <div>
          <h3 class="exp-detail-role">${active.role}</h3>
          <div class="exp-detail-company">${active.company} · ${active.location}</div>
        </div>
        <span class="category-pill">${active.period}</span>
      </div>

      <p class="exp-detail-summary">${active.summary}</p>

      <ul class="exp-bullets">
        ${active.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>

      <div class="tag-list">
        ${active.tags.map((tag) => `<span class="tech-pill">${tag}</span>`).join("")}
      </div>
    `;
  }

  function renderEducation() {
    const data = getData();
    eduGrid.innerHTML = data.education
      .map(
        (ed) => `
        <article class="bento-card edu-card">
          <span class="edu-year mono-accent">${ed.year}</span>
          <h4 class="edu-degree">${ed.degree}</h4>
          <div class="edu-school">${ed.school}</div>
          <p class="edu-extra">${ed.extra}</p>
        </article>
      `
      )
      .join("");
  }

  function renderStack() {
    const data = getData();
    stackGrid.innerHTML = data.stack
      .map(
        (group) => `
        <article class="bento-card stack-card">
          <div class="stack-card-head">
            <h3 class="stack-card-title">${group.title}</h3>
            <span class="stack-card-tag mono-accent">${group.tag}</span>
          </div>
          <div class="stack-pills">
            ${group.items.map((item) => `<span class="stack-pill">${item}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderAll() {
    applyStaticTranslations();
    renderApps();
    renderExperience();
    renderEducation();
    renderStack();
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  // Event Listeners
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.dataset.lang;
      localStorage.setItem("jomibusa_lang", currentLang);
      trackEvent("language_switch", { language: currentLang });
      renderAll();
    });
  });

  if (navCvBtn) {
    navCvBtn.addEventListener("click", () => {
      trackEvent("cv_download", { language: currentLang, location: "navbar" });
    });
  }

  document.querySelectorAll(".cv-download-item").forEach((link) => {
    link.addEventListener("click", () => {
      const lang = link.getAttribute("href")?.includes("_EN.pdf") ? "en" : "es";
      trackEvent("cv_download", { language: lang, location: "contact_card" });
    });
  });

  appFilters.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      appFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderApps();
    });
  });

  modalClose.addEventListener("click", closeAppModal);
  appModal.addEventListener("click", (e) => {
    if (e.target === appModal) closeAppModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && appModal.classList.contains("open")) {
      closeAppModal();
    }
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = "jomibusadeveloper@gmail.com";
      trackEvent("email_copy", { method: "button" });
      try {
        await navigator.clipboard.writeText(email);
        showToast(getData().ui["contact.copied"]);
      } catch {
        showToast(email);
      }
    });
  }

  // Mobile Menu
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Scroll-Spy Active Nav Link
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  window.addEventListener(
    "scroll",
    () => {
      let currentId = "";
      sections.forEach((section) => {
        const top = section.offsetTop - 140;
        if (window.scrollY >= top) {
          currentId = section.id;
        }
      });

      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    },
    { passive: true }
  );

  // Initial Render
  renderAll();
})();
