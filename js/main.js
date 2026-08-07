/* ============================================================
   MAIN SCRIPT — animations, GitHub API data, and charts.
   You normally don't need to touch this file; edit config.js.
   ============================================================ */

(() => {
  const USER = CONFIG.githubUsername;

  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  document.getElementById("theme-toggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
    renderLangChart(); // redraw chart with new theme colors
  });

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById("nav-burger");
  const navLinks = document.getElementById("nav-links");
  burger.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  /* ---------- Static content from config ---------- */
  document.getElementById("hero-name").textContent = CONFIG.name;
  document.getElementById("footer-name").textContent = CONFIG.name;
  document.getElementById("footer-year").textContent = new Date().getFullYear();
  document.getElementById("hero-avatar").src = `https://github.com/${USER}.png?size=240`;
  document.getElementById("contact-lead").textContent = CONFIG.contactLead;
  document.getElementById("all-repos-link").href = `https://github.com/${USER}?tab=repositories`;
  document.getElementById("contrib-chart").src = `https://ghchart.rshah.org/667eea/${USER}`;
  document.getElementById("snake-img").src = `https://raw.githubusercontent.com/${USER}/${USER}/output/github-snake-dark.svg`;

  document.getElementById("about-text").innerHTML = CONFIG.aboutParagraphs
    .map((p) => `<p>${p}</p>`)
    .join("");

  /* ---------- Social icons ---------- */
  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1.2h3.7l-8.1 9.3L24 22.8h-7.5l-5.9-7.7-6.7 7.7H.2l8.7-9.9L0 1.2h7.7l5.3 7 6-7zm-1.3 19.4h2L6.6 3.3H4.4l13.2 17.3z"/></svg>',
    huggingface: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a9.5 9.5 0 0 0-9.5 9.5c0 1.9.6 3.7 1.5 5.2-.4.3-.7.8-.8 1.4-.1.5 0 1 .2 1.5-.3.4-.4.9-.4 1.4.1 1 .9 1.7 2.4 2.2 1 .3 2.3.5 3.3.5.9 0 1.7-.1 2.3-.4.3.1.7.1 1 .1s.7 0 1-.1c.6.3 1.4.4 2.3.4 1 0 2.3-.2 3.3-.5 1.5-.5 2.3-1.2 2.4-2.2 0-.5-.1-1-.4-1.4.2-.5.3-1 .2-1.5-.1-.6-.4-1.1-.8-1.4.9-1.5 1.5-3.3 1.5-5.2A9.5 9.5 0 0 0 12 2zM8.2 8.4c.6 0 1.1.5 1.1 1.1s-.5 1.1-1.1 1.1S7.1 10.1 7.1 9.5s.5-1.1 1.1-1.1zm7.6 0c.6 0 1.1.5 1.1 1.1s-.5 1.1-1.1 1.1-1.1-.5-1.1-1.1.5-1.1 1.1-1.1zM8.4 12.6c.9 1 2.2 1.6 3.6 1.6s2.7-.6 3.6-1.6c.2-.2.2-.5 0-.7s-.5-.2-.7 0a3.8 3.8 0 0 1-5.8 0c-.2-.2-.5-.2-.7 0s-.2.5 0 .7z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2 2 0 1 1 0-4.1 2 2 0 0 1 0 4.1zM7.1 20.5H3.5V9h3.6v11.5z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  };

  const socialsHtml = CONFIG.socials
    .map(
      (s) =>
        `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}" title="${s.label}">${ICONS[s.icon] || ICONS.github}</a>`
    )
    .join("");
  document.getElementById("hero-socials").innerHTML = socialsHtml;
  document.getElementById("contact-links").innerHTML = CONFIG.socials
    .map((s) => `<a class="btn btn-ghost" href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`)
    .join("");

  /* ---------- Skills ---------- */
  document.getElementById("skills-groups").innerHTML = CONFIG.skills
    .map(
      (group) => `
      <div class="skill-group reveal">
        <h3>${group.category}</h3>
        <div class="skill-items">
          ${group.items
            .map(
              (i) =>
                `<span class="skill-chip"><img src="https://skillicons.dev/icons?i=${i}" alt="${i}" loading="lazy"/>${i}</span>`
            )
            .join("")}
        </div>
      </div>`
    )
    .join("");

  /* ---------- Typing animation ---------- */
  const typingEl = document.getElementById("typing");
  let lineIdx = 0, charIdx = 0, deleting = false;
  function typeLoop() {
    const line = CONFIG.typingLines[lineIdx % CONFIG.typingLines.length];
    charIdx += deleting ? -1 : 1;
    typingEl.textContent = line.slice(0, charIdx);
    let delay = deleting ? 40 : 85;
    if (!deleting && charIdx === line.length) { deleting = true; delay = 1800; }
    else if (deleting && charIdx === 0) { deleting = false; lineIdx++; delay = 400; }
    setTimeout(typeLoop, delay);
  }
  typeLoop();

  /* ---------- Particle network (hero background) ---------- */
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  let particles = [];
  function particleColor() {
    return getComputedStyle(root).getPropertyValue("--particle").trim();
  }
  function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const count = Math.min(90, Math.floor(canvas.width / 16));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 1.8 + 0.6,
    }));
  }
  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const color = particleColor();
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = color;
          ctx.globalAlpha = 1 - dist / 130;
          ctx.lineWidth = 0.6;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  drawParticles();

  /* ---------- Scroll reveal ---------- */
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
    { threshold: 0.12 }
  );
  function observeReveals() {
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => observer.observe(el));
  }
  observeReveals();

  /* ---------- Active nav link on scroll ---------- */
  const sections = [...document.querySelectorAll("section[id], header[id]")];
  const navAnchors = [...document.querySelectorAll(".nav-links a")];
  window.addEventListener("scroll", () => {
    const pos = window.scrollY + 120;
    let current = sections[0]?.id;
    for (const s of sections) if (s.offsetTop <= pos) current = s.id;
    navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  }, { passive: true });

  /* ---------- Animated counters ---------- */
  function animateCounter(el, target) {
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- GitHub data: profile, repos, chart ---------- */
  const LANG_COLORS = {
    Python: "#3572A5", TypeScript: "#3178c6", JavaScript: "#f1e05a",
    HTML: "#e34c26", CSS: "#563d7c", PHP: "#4F5D95", Blade: "#f7523f",
    "Jupyter Notebook": "#DA5B0B", Shell: "#89e051", C: "#555555",
    "C++": "#f34b7d", Java: "#b07219", Go: "#00ADD8", Rust: "#dea584",
  };
  let langCounts = {};
  let langChart = null;

  function renderLangChart() {
    const entries = Object.entries(langCounts).sort((a, b) => b[1] - a[1]).slice(0, 8);
    if (!entries.length || typeof Chart === "undefined") return;
    const isDark = root.dataset.theme === "dark";
    const textColor = isDark ? "#9aa0c3" : "#5b6080";
    if (langChart) langChart.destroy();
    langChart = new Chart(document.getElementById("lang-chart"), {
      type: "doughnut",
      data: {
        labels: entries.map(([l]) => l),
        datasets: [{
          data: entries.map(([, c]) => c),
          backgroundColor: entries.map(([l]) => LANG_COLORS[l] || "#667eea"),
          borderWidth: 2,
          borderColor: isDark ? "#12152a" : "#ffffff",
          hoverOffset: 10,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "62%",
        plugins: {
          legend: { position: "bottom", labels: { color: textColor, padding: 14, usePointStyle: true } },
          tooltip: { callbacks: { label: (c) => ` ${c.label}: ${c.parsed} repo${c.parsed > 1 ? "s" : ""}` } },
        },
        animation: { animateRotate: true, duration: 1200 },
      },
    });
  }

  async function loadGitHub() {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${USER}`),
        fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`),
      ]);
      if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API limit reached");
      const user = await userRes.json();
      const repos = await reposRes.json();

      // Counters
      animateCounter(document.getElementById("stat-repos"), user.public_repos);
      animateCounter(document.getElementById("stat-followers"), user.followers);
      animateCounter(
        document.getElementById("stat-years"),
        Math.max(1, new Date().getFullYear() - new Date(user.created_at).getFullYear())
      );

      // Language aggregation
      langCounts = {};
      for (const r of repos) if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      animateCounter(document.getElementById("stat-langs"), Object.keys(langCounts).length);
      renderLangChart();

      // Project cards: featured first (config order), then recent non-forks
      const byName = Object.fromEntries(repos.map((r) => [r.name.toLowerCase(), r]));
      const featured = CONFIG.featuredRepos
        .map((n) => byName[n.toLowerCase()])
        .filter(Boolean);
      const rest = repos.filter(
        (r) =>
          !featured.includes(r) &&
          r.name.toLowerCase() !== USER.toLowerCase() &&
          !(CONFIG.hideForks && r.fork)
      );
      const list = [...featured, ...rest].slice(0, CONFIG.maxProjects);

      document.getElementById("projects-grid").innerHTML = list
        .map((r) => {
          const isFeatured = featured.includes(r);
          const color = LANG_COLORS[r.language] || "#667eea";
          return `
          <a class="project-card reveal" href="${r.html_url}" target="_blank" rel="noopener">
            <div class="project-head">
              <span class="project-name">${r.name}</span>
              ${isFeatured ? '<span class="project-badge">Featured</span>' : ""}
            </div>
            <p class="project-desc">${r.description || "No description yet."}</p>
            <div class="project-meta">
              ${r.language ? `<span><span class="lang-dot" style="background:${color}"></span>${r.language}</span>` : ""}
              <span>★ ${r.stargazers_count}</span>
              <span>⑂ ${r.forks_count}</span>
            </div>
          </a>`;
        })
        .join("");
      observeReveals();
    } catch (err) {
      document.getElementById("projects-grid").innerHTML =
        `<p class="loading-hint">Couldn't load repositories right now (${err.message}). ` +
        `<a href="https://github.com/${USER}?tab=repositories" target="_blank" rel="noopener" style="color:var(--accent-1)">View them on GitHub →</a></p>`;
    }
  }
  loadGitHub();
})();
