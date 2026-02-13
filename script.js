// script.js — Interactions: nav toggle, smooth scroll, observers, contact form

document.addEventListener("DOMContentLoaded", function () {
  const body = document.body;
  const nav = document.getElementById("nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main .section");
  const hero = document.querySelector(".hero");

  // Mobile nav toggle
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open");
  });

  // Close mobile nav when clicking a link
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      // Smooth scroll handled by CSS/JS — close mobile nav
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Smooth scroll for in-page links (compatible behavior)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Intersection Observer to reveal sections (fade-in) and highlight nav
  const observerOptions = { root: null, rootMargin: "0px", threshold: 0.45 };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const id = entry.target.id;
      const navActive = document.querySelector(`.nav-link[href='#${id}']`);
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        if (navActive) {
          document
            .querySelectorAll(".nav-link")
            .forEach((n) => n.classList.remove("active"));
          navActive.classList.add("active");
        }
      }
    });
  }, observerOptions);

  sections.forEach((section) => sectionObserver.observe(section));

  // Hero initial load fade-in
  setTimeout(() => {
    hero.classList.add("loaded");
  }, 120);

  // Contact form submission handling
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you! I will get back to you soon.");
      contactForm.reset();
    });
  }
});
