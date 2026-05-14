const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const gmailLinks = document.querySelectorAll(".gmail-link");
const revealItems = document.querySelectorAll(".reveal, .reveal-group");
const heroVisual = document.querySelector(".hero-visual");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelector("#year").textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

gmailLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const popup = window.open(
      link.href,
      "gmailCompose",
      "width=720,height=640,menubar=no,toolbar=no,location=no,status=no"
    );

    if (!popup) {
      window.location.href = link.href;
    }
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (heroVisual && !reduceMotion) {
  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;

    heroVisual.style.setProperty("--pointer-x", x.toFixed(2));
    heroVisual.style.setProperty("--pointer-y", y.toFixed(2));
  });

  window.addEventListener(
    "scroll",
    () => {
      const lift = Math.min(window.scrollY * -0.025, 0);
      heroVisual.style.setProperty("--scroll-lift", lift.toFixed(2));
    },
    { passive: true }
  );
}
