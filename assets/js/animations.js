const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const projectGrid = document.querySelector("#project-grid");
let initialized = false;
let projectMedia;
let lenis;

function showStaticContent(root = document) {
  root.querySelectorAll?.(".reveal").forEach((item) => item.classList.add("is-visible"));
}

function startLenis() {
  if (typeof window.Lenis !== "function" || lenis) return;

  // Drive Lenis from GSAP's ticker so ScrollTrigger and smooth scrolling stay in sync.
  lenis = new window.Lenis({ autoRaf: false, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  window.portfolioLenis = lenis;
}

function animateReveal(elements, options = {}) {
  elements.forEach((element, index) => {
    gsap.fromTo(element,
      { autoAlpha: 0, y: options.y ?? 18 },
      {
        autoAlpha: 1,
        y: 0,
        duration: options.duration ?? 0.65,
        delay: options.stagger ? index * options.stagger : 0,
        ease: "power3.out",
        overwrite: "auto",
        onStart: () => element.classList.add("will-change-transform-opacity"),
        onComplete: () => element.classList.remove("will-change-transform-opacity"),
        scrollTrigger: {
          trigger: element,
          start: options.start ?? "top 88%",
          once: true
        }
      }
    );
  });
}

function setupHero(isDesktop) {
  const hero = document.querySelector("#top");
  const copy = hero?.querySelector(".hero-copy");
  const visual = hero?.querySelector(".hero-art");
  const title = copy?.querySelector("#hero-title");
  const actions = copy?.querySelectorAll(".hero-actions .button");
  if (!copy || !visual || !title) return () => {};

  // Keep the text mask for desktop; mobile gets only a short opacity/2D entrance.
  if (isDesktop) gsap.set(title, { clipPath: "inset(0 100% 0 0)" });
  const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  timeline.fromTo(copy, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.65 });
  if (isDesktop) {
    timeline.to(title, { clipPath: "inset(0 0% 0 0)", duration: 0.9 }, "-=0.25");
  } else {
    timeline.fromTo(title, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.25");
  }
  timeline
    .fromTo(actions || [],
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.12 },
      "-=0.32"
    )
    .fromTo(visual, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 }, "-=0.48");

  if (!isDesktop) return () => timeline.kill();

  const illustration = visual.querySelector(".flow-illustration");
  const badge = visual.querySelector(".hero-art-label");
  const orb = hero.querySelector(".parallax-orb");
  gsap.set(visual, { transformPerspective: 1200, transformStyle: "preserve-3d" });
  if (illustration) gsap.set(illustration, { z: 24, transformStyle: "preserve-3d" });
  if (badge) gsap.set(badge, { z: 56 });
  if (orb) gsap.set(orb, { z: -36 });
  visual.classList.add("will-change-transform");

  const rotateX = gsap.quickTo(visual, "rotationX", { duration: 0.45, ease: "power3.out" });
  const rotateY = gsap.quickTo(visual, "rotationY", { duration: 0.45, ease: "power3.out" });
  const moveX = illustration && gsap.quickTo(illustration, "x", { duration: 0.6, ease: "power3.out" });
  const moveY = illustration && gsap.quickTo(illustration, "y", { duration: 0.6, ease: "power3.out" });
  const badgeX = badge && gsap.quickTo(badge, "x", { duration: 0.8, ease: "power3.out" });
  const badgeY = badge && gsap.quickTo(badge, "y", { duration: 0.8, ease: "power3.out" });
  const orbX = orb && gsap.quickTo(orb, "x", { duration: 1, ease: "power3.out" });
  const orbY = orb && gsap.quickTo(orb, "y", { duration: 1, ease: "power3.out" });

  function onPointerMove(event) {
    const bounds = visual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX(-y * 7);
    rotateY(x * 8);
    moveX?.(-x * 14);
    moveY?.(-y * 10);
    badgeX?.(x * 12);
    badgeY?.(y * 10);
    orbX?.(-x * 24);
    orbY?.(-y * 20);
  }

  function onPointerLeave() {
    rotateX(0);
    rotateY(0);
    moveX?.(0);
    moveY?.(0);
    badgeX?.(0);
    badgeY?.(0);
    orbX?.(0);
    orbY?.(0);
  }

  visual.addEventListener("pointermove", onPointerMove);
  visual.addEventListener("pointerleave", onPointerLeave);
  gsap.fromTo(visual, { y: 0, scale: 1 }, {
    y: -32,
    scale: 0.98,
    ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 1 }
  });

  return () => {
    visual.removeEventListener("pointermove", onPointerMove);
    visual.removeEventListener("pointerleave", onPointerLeave);
    visual.classList.remove("will-change-transform");
    timeline.kill();
  };
}

function setupServices(isDesktop) {
  const cards = [...document.querySelectorAll("#service-grid .service-card")];
  const removeListeners = [];

  cards.forEach((card, index) => {
    gsap.fromTo(card,
      { autoAlpha: 0, y: isDesktop ? 60 : 22, rotationX: isDesktop ? 12 : 0 },
      {
        autoAlpha: 1,
        y: 0,
        rotationX: 0,
        duration: isDesktop ? 0.85 : 0.55,
        delay: index * (isDesktop ? 0.1 : 0.06),
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 88%", once: true }
      }
    );

    if (!isDesktop) return;

    card.classList.add("tilt-ready");
    card.classList.add("will-change-transform");
    const tiltX = gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power3.out" });
    const tiltY = gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power3.out" });
    const glareX = gsap.quickTo(card, "--glare-x", { duration: 0.25, ease: "power2.out" });
    const glareY = gsap.quickTo(card, "--glare-y", { duration: 0.25, ease: "power2.out" });

    function onPointerMove(event) {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      tiltX((0.5 - y) * 8);
      tiltY((x - 0.5) * 8);
      glareX(x * 100);
      glareY(y * 100);
    }

    function onPointerLeave() {
      tiltX(0);
      tiltY(0);
      glareX(50);
      glareY(50);
    }

    card.addEventListener("pointermove", onPointerMove);
    card.addEventListener("pointerleave", onPointerLeave);
    removeListeners.push(() => {
      card.removeEventListener("pointermove", onPointerMove);
      card.removeEventListener("pointerleave", onPointerLeave);
      card.classList.remove("tilt-ready");
      card.classList.remove("will-change-transform");
    });
  });

  return () => removeListeners.forEach((remove) => remove());
}

function setupPageReveals() {
  const items = [...document.querySelectorAll(".reveal")]
    .filter((item) => !item.matches(".hero-copy, .hero-art, .service-card, .project-card")
      && !item.closest("#contact"));
  animateReveal(items);
}

function setupContact(isDesktop) {
  const layout = document.querySelector("#contact .contact-layout");
  if (!layout) return;
  const content = [...layout.querySelectorAll(".reveal")];
  gsap.fromTo(layout,
    {
      autoAlpha: 0,
      y: isDesktop ? 28 : 20,
      scale: isDesktop ? 0.98 : 1,
      clipPath: isDesktop ? "inset(8% 0 0 0)" : "inset(5% 0 0 0)"
    },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      clipPath: "inset(0 0 0 0)",
      duration: isDesktop ? 0.9 : 0.6,
      ease: "power3.out",
      scrollTrigger: { trigger: layout, start: "top 82%", once: true }
    }
  );
  if (content.length) {
    gsap.fromTo(content, { autoAlpha: 0, y: 16 }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.55,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: layout, start: "top 82%", once: true }
    });
  }
}

function setupOptionalSections(isDesktop) {
  // These selectors are intentionally optional; the current homepage has no stats/testimonials yet.
  document.querySelectorAll(".section-stats, .stats-bar, [data-stats]").forEach((section) => {
    section.querySelectorAll("[data-count]").forEach((counter) => {
      const target = Number(counter.dataset.count);
      if (!Number.isFinite(target) || target < 0) return;

      const value = { current: 0 };
      const prefix = counter.dataset.countPrefix || "";
      const suffix = counter.dataset.countSuffix || "";
      gsap.to(value, {
        current: target,
        duration: 1.6,
        ease: "power1.out",
        onUpdate: () => { counter.textContent = `${prefix}${Math.round(value.current)}${suffix}`; },
        scrollTrigger: { trigger: counter, start: "top 88%", once: true }
      });
    });

    const accents = section.querySelectorAll(".stats-accent");
    if (isDesktop) {
      accents.forEach((accent, index) => {
        gsap.fromTo(accent, { yPercent: -8 }, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 }
        });
      });
    }
  });

  if (isDesktop) {
    document.querySelectorAll(".section-testimonials .testimonial-card").forEach((card, index) => {
      const drift = index % 2 ? 18 : -18;
      gsap.fromTo(card, { x: drift }, {
        x: -drift,
        ease: "none",
        scrollTrigger: { trigger: card.parentElement, start: "top bottom", end: "bottom top", scrub: 1 }
      });
    });
  }
}

function addAmbientOrbs() {
  const sections = [...document.querySelectorAll("main > .section-shell")];
  sections.forEach((section, index) => {
    if (section.querySelector(":scope > .parallax-orb")) return;
    const orb = document.createElement("span");
    orb.className = `parallax-orb${index % 2 ? " parallax-orb-alt" : ""}`;
    orb.setAttribute("aria-hidden", "true");
    section.prepend(orb);
    gsap.fromTo(orb,
      { yPercent: -30 - (index % 3) * 4, xPercent: index % 2 ? 8 : -8 },
      {
        yPercent: 38 + (index % 3) * 4,
        xPercent: index % 2 ? -9 : 9,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.2 }
      }
    );
  });

  return () => sections.forEach((section) => section.querySelector(":scope > .parallax-orb")?.remove());
}

function setupPageAnimations() {
  if (initialized) return;
  initialized = true;

  if (!gsap || !ScrollTrigger) {
    showStaticContent();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) startLenis();
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (event) => {
    if (event.matches) lenis?.stop();
    else startLenis();
  });

  gsap.context(() => {
    const media = gsap.matchMedia();
    media.add({
      desktop: "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
      mobile: "(max-width: 1023px)",
      reduced: "(prefers-reduced-motion: reduce)"
    }, (context) => {
      const { desktop, reduced } = context.conditions;
      if (reduced) {
        showStaticContent();
        return;
      }

      const isDesktop = Boolean(desktop);
      const cleanups = [];
      if (isDesktop) {
        cleanups.push(addAmbientOrbs());
      }
      cleanups.push(
        setupHero(isDesktop),
        setupServices(isDesktop),
        setupPageReveals(),
        setupContact(isDesktop)
      );
      if (isDesktop) {
        setupOptionalSections(true);
      } else {
        setupOptionalSections(false);
      }

      return () => cleanups.forEach((cleanup) => cleanup?.());
    });
  }, document.body);

  setupProjectAnimations();
}

function setupProjectAnimations() {
  if (!initialized || !projectGrid || !gsap || !ScrollTrigger) return;
  projectMedia?.revert();
  projectMedia = gsap.matchMedia();
  projectMedia.add({
    desktop: "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
    mobile: "(max-width: 1023px)",
    reduced: "(prefers-reduced-motion: reduce)"
  }, (context) => {
    const cards = [...projectGrid.querySelectorAll(".project-card")];
    const removeListeners = [];
    const { desktop, reduced } = context.conditions;
    if (reduced) {
      showStaticContent(projectGrid);
      return;
    }

    cards.forEach((card, index) => {
      gsap.fromTo(card,
        { autoAlpha: 0, y: desktop ? 40 : 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: desktop ? 0.7 : 0.55,
          delay: index % 2 * 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%", once: true }
        }
      );
    });

    if (desktop) {
      cards.forEach((card) => {
        const frame = card.querySelector(".project-image-link");
        if (frame) {
          // Project art contains baked-in titles; drift the full card instead of zoom-cropping the image.
          gsap.fromTo(card, { yPercent: -1.5 }, {
            yPercent: 1.5,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true }
          });
        }

        const button = card.querySelector(".project-visit");
        if (!button) return;
        const moveX = gsap.quickTo(button, "x", { duration: 0.35, ease: "power3.out" });
        const moveY = gsap.quickTo(button, "y", { duration: 0.35, ease: "power3.out" });
        let centerX = 0;
        let centerY = 0;

        function onPointerEnter() {
          const bounds = button.getBoundingClientRect();
          centerX = bounds.left + bounds.width / 2;
          centerY = bounds.top + bounds.height / 2;
        }

        function onPointerMove(event) {
          moveX((event.clientX - centerX) * 0.18);
          moveY((event.clientY - centerY) * 0.18);
        }

        function onPointerLeave() {
          gsap.to(button, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
        }

        button.addEventListener("pointerenter", onPointerEnter);
        button.addEventListener("pointermove", onPointerMove);
        button.addEventListener("pointerleave", onPointerLeave);
        removeListeners.push(() => {
          button.removeEventListener("pointerenter", onPointerEnter);
          button.removeEventListener("pointermove", onPointerMove);
          button.removeEventListener("pointerleave", onPointerLeave);
        });
      });
    }

    return () => removeListeners.forEach((remove) => remove());
  });

  requestAnimationFrame(() => ScrollTrigger.refresh());
}

function refreshPortfolioAnimations(root = document) {
  if (!initialized) return;

  if (root === document || root === projectGrid || root.querySelector?.("#project-grid")) {
    setupProjectAnimations();
  }
  ScrollTrigger?.refresh();
}

window.refreshPortfolioAnimations = refreshPortfolioAnimations;
window.addEventListener("portfolio:content-ready", setupPageAnimations);
if (document.documentElement.dataset.portfolioContentReady === "true") setupPageAnimations();
