document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const siteNav = document.querySelector(".site-nav");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const onScrollHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  if (navToggle && siteNav) {
    const setNav = (open) => {
      siteNav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      navToggle.textContent = open ? "Fechar" : "Menu";
    };

    navToggle.addEventListener("click", () => {
      setNav(!siteNav.classList.contains("is-open"));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setNav(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !siteNav.classList.contains("is-open")) return;
      setNav(false);
      navToggle.focus();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) setNav(false);
    });
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (reduceMotion || typeof IntersectionObserver === "undefined") {
    revealItems.forEach((item) => item.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  window.setTimeout(() => {
    revealItems.forEach((item) => item.classList.add("visible"));
  }, 1500);

  const goalCards = document.querySelectorAll("[data-goal]");
  if (goalCards.length > 0) {
    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      goalCards.forEach((card) => card.classList.add("is-filled"));
    } else {
      const goalObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-filled");
              goalObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      goalCards.forEach((card) => goalObserver.observe(card));
    }

    window.setTimeout(() => {
      goalCards.forEach((card) => card.classList.add("is-filled"));
    }, 1500);
  }

  const sectionLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  if (sectionLinks.length > 0 && typeof IntersectionObserver !== "undefined") {
    const linkBySection = new Map();
    sectionLinks.forEach((link) => {
      const section = document.querySelector(link.getAttribute("href"));
      if (section) linkBySection.set(section, link);
    });

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          sectionLinks.forEach((link) => {
            link.classList.remove("is-active");
            link.removeAttribute("aria-current");
          });
          const activeLink = linkBySection.get(entry.target);
          if (activeLink) {
            activeLink.classList.add("is-active");
            activeLink.setAttribute("aria-current", "location");
          }
        });
      },
      { rootMargin: "-38% 0px -54% 0px", threshold: 0 }
    );

    linkBySection.forEach((_, section) => spyObserver.observe(section));
  }
});
