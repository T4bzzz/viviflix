function getProfileId() {
  return localStorage.getItem("viviflix_profile");
}

function setProfileId(id) {
  localStorage.setItem("viviflix_profile", id);
}

function getCurrentProfile() {
  const id = getProfileId();
  return PROFILES.find((p) => p.id === id) || null;
}

function avatarHtml(profile, size) {
  return `
    <div class="avatar-circle" style="background: linear-gradient(135deg, ${profile.colorFrom}, ${profile.colorTo})">
      <span class="avatar-initials">${profile.initials}</span>
      <img src="${profile.avatar}" alt="" onerror="this.style.display='none'" />
    </div>
  `;
}

function byLang(obj) {
  const lang = getLang();
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  return obj[lang] || obj.en || "";
}

function seasonLabel(season) {
  return byLang(season.label);
}

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("toast-visible");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("toast-visible"), 2200);
}

function bindSound(el, { click = true, hover = true } = {}) {
  if (!el) return;
  if (hover) el.addEventListener("mouseenter", () => AudioEngine.playHover());
  if (click) el.addEventListener("click", () => AudioEngine.playClick());
}

function cardHtml(series) {
  const title = byLang(series.title);
  const comingSoon = series.comingSoon;
  return `
    <div class="card ${comingSoon ? "card-coming-soon" : ""}" data-id="${series.id}">
      <div class="card-thumb">
        <span class="card-thumb-title">${title}</span>
        ${comingSoon ? `<span class="card-badge">${t("comingSoon")}</span>` : ""}
      </div>
    </div>
  `;
}

function renderProfiles() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <section class="profile-screen">
      <h1>${t("whosWatching")}</h1>
      <div class="profile-grid">
        ${PROFILES.map(
          (p) => `
          <div class="profile-item" data-id="${p.id}">
            ${avatarHtml(p)}
            <span class="profile-name">${p.name}</span>
          </div>
        `
        ).join("")}
      </div>
    </section>
  `;

  app.querySelectorAll(".profile-item").forEach((item) => {
    bindSound(item, { click: false, hover: true });
    item.addEventListener("click", () => {
      AudioEngine.playIntro();
      setProfileId(item.getAttribute("data-id"));
      renderChrome();
      navigate("#/");
      render();
    });
  });
}

function renderHome() {
  const app = document.getElementById("app");
  const hero = HUGO_SERIES;
  const profile = getCurrentProfile();
  app.innerHTML = `
    <section class="hero">
      <div class="hero-content">
        ${profile ? `<p class="profile-greeting">${t("continueWatchingPrefix")}${profile.name}</p>` : ""}
        <h1 class="hero-title">${byLang(hero.title)}</h1>
        <p class="hero-tagline">${byLang(hero.tagline)}</p>
        <div class="hero-actions">
          <button class="btn btn-primary" id="hero-play">▶ ${t("heroPlay")}</button>
          <button class="btn btn-secondary" id="hero-info">ℹ ${t("heroMoreInfo")}</button>
        </div>
      </div>
    </section>
    <section class="row">
      <h2 class="row-title">${t("sectionPopular")}</h2>
      <div class="row-track">
        ${cardHtml(hero)}
      </div>
    </section>
    <section class="row">
      <h2 class="row-title">${t("sectionMore")}</h2>
      <div class="row-track">
        ${OTHER_SERIES.map(cardHtml).join("")}
      </div>
    </section>
  `;

  bindSound(document.getElementById("hero-play"));
  bindSound(document.getElementById("hero-info"));
  document.getElementById("hero-play").addEventListener("click", () => navigate(`#/series/${hero.id}`));
  document.getElementById("hero-info").addEventListener("click", () => navigate(`#/series/${hero.id}`));

  app.querySelectorAll(".card").forEach((card) => {
    bindSound(card);
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-id");
      const series = ALL_SERIES.find((s) => s.id === id);
      if (series.comingSoon) {
        showToast(t("comingSoonToast"));
      } else {
        navigate(`#/series/${id}`);
      }
    });
  });
}

function episodeHtml(series, season, ep) {
  return `
    <div class="episode-row">
      <div class="episode-number">${ep.number}</div>
      <div class="episode-thumb"></div>
      <div class="episode-info">
        <div class="episode-title-row">
          <span class="episode-title">${byLang(ep.title)}</span>
          <span class="episode-duration">${ep.duration}</span>
        </div>
        <p class="episode-description">${byLang(ep.description)}</p>
      </div>
    </div>
  `;
}

function renderSeries(id) {
  const app = document.getElementById("app");
  const series = ALL_SERIES.find((s) => s.id === id);
  if (!series || series.comingSoon) {
    navigate("#/");
    return;
  }

  app.innerHTML = `
    <section class="series-hero">
      <button class="btn btn-back" id="back-home">← ${t("backToHome")}</button>
      <h1 class="series-title">${byLang(series.title)}</h1>
      <p class="series-meta">${series.match} ${t("matchLabel")} • ${series.year}</p>
      <p class="series-description">${byLang(series.description)}</p>
    </section>
    <section class="seasons">
      ${series.seasons
        .map(
          (season) => `
        <div class="season-block">
          <h2 class="season-title">${seasonLabel(season)}</h2>
          <div class="episode-list">
            ${season.episodes.map((ep) => episodeHtml(series, season, ep)).join("")}
          </div>
        </div>
      `
        )
        .join("")}
    </section>
  `;

  const backBtn = document.getElementById("back-home");
  bindSound(backBtn);
  backBtn.addEventListener("click", () => navigate("#/"));
}

function renderSettings() {
  const app = document.getElementById("app");
  const lang = getLang();
  app.innerHTML = `
    <section class="settings">
      <button class="btn btn-back" id="back-home">← ${t("backToHome")}</button>
      <h1>${t("settingsTitle")}</h1>
      <div class="settings-row">
        <div>
          <div class="settings-label">${t("settingsLanguage")}</div>
          <div class="settings-hint">${t("settingsLanguageHint")}</div>
        </div>
        <div class="lang-toggle">
          <button class="lang-btn ${lang === "de" ? "active" : ""}" data-lang="de">Deutsch</button>
          <button class="lang-btn ${lang === "en" ? "active" : ""}" data-lang="en">English</button>
        </div>
      </div>
    </section>
  `;

  const backBtn = document.getElementById("back-home");
  bindSound(backBtn);
  backBtn.addEventListener("click", () => navigate("#/"));
  app.querySelectorAll(".lang-btn").forEach((btn) => {
    bindSound(btn);
    btn.addEventListener("click", () => {
      setLang(btn.getAttribute("data-lang"));
      renderChrome();
      render();
    });
  });
}

function renderChrome() {
  document.getElementById("nav-home-label").textContent = t("navHome");
  document.getElementById("nav-series-label").textContent = t("navSeries");
  document.getElementById("nav-settings-label").textContent = t("navSettings");
  document.getElementById("footer-disclaimer").textContent = t("footerDisclaimer");

  const navProfile = document.getElementById("nav-profile");
  const profile = getCurrentProfile();
  if (profile) {
    navProfile.innerHTML = `${avatarHtml(profile)}<span class="nav-profile-name">${profile.name}</span>`;
    navProfile.style.display = "flex";
    navProfile.title = t("switchProfile");
  } else {
    navProfile.style.display = "none";
  }
}

function navigate(hash) {
  window.location.hash = hash;
}

function render() {
  const hash = window.location.hash || "#/";
  const app = document.getElementById("app");
  app.classList.remove("fade-in");

  if (!getProfileId() && hash !== "#/profiles") {
    renderProfiles();
  } else if (hash === "#/profiles") {
    renderProfiles();
  } else if (hash.startsWith("#/series/")) {
    const id = hash.replace("#/series/", "");
    renderSeries(id);
  } else if (hash === "#/settings") {
    renderSettings();
  } else {
    renderHome();
  }

  requestAnimationFrame(() => app.classList.add("fade-in"));
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  render();

  const navProfile = document.getElementById("nav-profile");
  bindSound(navProfile);
  navProfile.addEventListener("click", () => navigate("#/profiles"));

  document.querySelectorAll(".navlinks a").forEach((a) => bindSound(a, { click: true, hover: true }));
});
