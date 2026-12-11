/* Progressive enhancement: everything below is optional polish.
   The page remains fully readable with JavaScript disabled. */

(() => {
  document.documentElement.classList.add("js");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Scroll-reveal animations ---------- */
  const revealTargets = document.querySelectorAll(
    ".section, .intro, .card, .research-entry, .mentor"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Animated metric counters ---------- */
  function animateMetric(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const group = el.dataset.group === "true";
    const format = (value) => {
      let text = value.toFixed(decimals);
      if (group) text = Number(text).toLocaleString("en-US");
      return text + suffix;
    };
    if (reducedMotion) {
      el.textContent = format(target);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = format(target * eased);
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const metricEls = document.querySelectorAll(".metric-num");
  if (!("IntersectionObserver" in window)) {
    metricEls.forEach(animateMetric);
  } else {
    const metricObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            animateMetric(entry.target);
            metricObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.5 }
    );
    metricEls.forEach((el) => metricObserver.observe(el));
  }

  /* ---------- Expandable research cards ---------- */
  document.querySelectorAll(".read-more").forEach((button) => {
    const details = document.getElementById(button.getAttribute("aria-controls"));
    if (!details) return;
    details.hidden = false;
    details.style.maxHeight = "0";
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      button.textContent = expanded ? "Read more" : "Read less";
      details.style.maxHeight = expanded ? "0" : details.scrollHeight + "px";
      details.classList.toggle("open", !expanded);
    });
  });

  /* ---------- Active nav link while scrolling ---------- */
  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const sectionsById = new Map(
    navLinks
      .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
      .filter(Boolean)
      .map((section) => [section.id, section])
  );
  if ("IntersectionObserver" in window && sectionsById.size) {
    let activeId = null;
    const setActive = (id) => {
      if (id === activeId) return;
      activeId = id;
      navLinks.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + id)
      );
    };
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5] }
    );
    sectionsById.forEach((section) => navObserver.observe(section));
  }
})();
