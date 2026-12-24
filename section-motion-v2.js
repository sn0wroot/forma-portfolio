(() => {
  const root = document.querySelector(".motion-background");
  if (!root || !Element.prototype.animate) return;
  const base = root.querySelector(".motion-base");
  const next = root.querySelector(".motion-next");
  const glow = root.querySelector(".motion-glow");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const palettes = {
    home: ["#d98c68", "#f6d7c2", "#a9573e", "#fff0e4"],
    about: ["#dfa17b", "#f9e2c9", "#b7775c", "#fff3df"],
    services: ["#d98c68", "#f6d7c2", "#a9573e", "#fff0e4"],
    contact: ["#9d8ac8", "#e8dafa", "#79619e", "#fff3ff"],
    process: ["#f3e7d8", "#f8efe3", "#d9b8a0", "#fffaf3"],
  };
  const easing = "cubic-bezier(.22, 1, .36, 1)";
  let backgroundAnimation;
  let glowAnimation;
  let targetBackground = "";
  let generation = 0;
  let entrances = [];

  function background(view, theme) {
    const colors = (view === "projects" && theme) ? [theme[0], theme[1], theme[2], theme[3]] : palettes[view] || palettes.home;
    const [a, b, deep, light] = colors;
    const image = `radial-gradient(ellipse at 50% 52%, ${light}99, transparent 65%), linear-gradient(165deg, ${a}, ${b} 56%, ${deep})`;
    if (image === targetBackground) return;
    const previous = targetBackground || image;
    targetBackground = image;
    const token = ++generation;
    backgroundAnimation?.cancel();
    glowAnimation?.cancel();
    base.style.background = previous;
    next.style.background = image;
    if (reduced.matches || previous === image) {
      base.style.background = image;
      next.style.opacity = "0";
      return;
    }
    backgroundAnimation = next.animate(
      [{ opacity: 0, transform: "scale(1.035)" }, { opacity: 1, transform: "scale(1)" }],
      { duration: 650, easing, fill: "both" }
    );
    glowAnimation = glow.animate(
      [{ transform: "translate(-7%, 3%) scale(.94)", opacity: .25 },
       { transform: "translate(5%, -2%) scale(1.06)", opacity: .7 }],
      { duration: 900, easing, fill: "both" }
    );
    backgroundAnimation.finished.then(() => {
      if (token !== generation) return;
      base.style.background = image;
      backgroundAnimation.cancel();
      next.style.opacity = "0";
    }).catch(() => {});
  }

  function reveal(elements) {
    entrances.forEach(animation => animation.cancel());
    entrances = [];
    if (reduced.matches) return;
    Array.from(elements).filter(el => el.getClientRects().length).forEach((el, index) => {
      const animation = el.animate(
        [{ opacity: 0, transform: "translateY(14px)" },
         { opacity: 1, transform: "translateY(0)" }],
        { duration: 480, delay: Math.min(index * 48, 190), easing, fill: "backwards" }
      );
      entrances.push(animation);
    });
  }

  const selectors = {
    home: ".landing-center > .page-kicker, .landing-center > h1, .landing-lead, .section-card",
    about: '[data-panel="about"] > .page-kicker, [data-panel="about"] > h1, [data-panel="about"] > .detail-lead, [data-panel="about"] .detail-grid > div, [data-panel="about"] > .page-button',
    contact: '[data-panel="contact"] > .page-kicker, [data-panel="contact"] > h1, [data-panel="contact"] > .detail-lead, [data-panel="contact"] .detail-actions > *',
    projects: ".project-heading > *, .info > .category, .info > h2, .info .fact, .description > *",
    services: ".services-heading, .service-card, .service-note",
    process: ".process-heading > *, .process-preview li",
  };

  function play(view, theme) {
    background(view, theme);
    reveal(document.querySelectorAll(selectors[view] || selectors.home));
  }

  function project(theme) {
    background("projects", theme);
    reveal(document.querySelectorAll(selectors.projects));
  }

  reduced.addEventListener("change", () => {
    if (!reduced.matches) return;
    ++generation;
    backgroundAnimation?.cancel();
    glowAnimation?.cancel();
    entrances.forEach(animation => animation.cancel());
    base.style.background = targetBackground;
    next.style.opacity = "0";
  });
  document.body.classList.add("motion-ready");
  window.portfolioMotion = { play, project };
})();
