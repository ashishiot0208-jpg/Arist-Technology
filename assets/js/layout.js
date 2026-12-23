/**
 * Lightweight UI helpers for static HTML pages:
 * - Navbar scroll elevation
 * - Contact form validation & confirmation notice
 * - Stat counter animation on scroll
 */
(function () {
  function initNavbarScroll() {
    const toggleScrolled = () => {
      const nav = document.querySelector(".site-navbar");
      if (!nav) return;
      nav.classList.toggle("scrolled", window.scrollY > 16);
    };
    window.addEventListener("scroll", toggleScrolled, { passive: true });
    toggleScrolled();
  }

  function initContactForm() {
    const form = document.getElementById("waterInquiryForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }

      const alertBox = document.getElementById("inquirySuccessAlert");
      if (alertBox) {
        alertBox.classList.remove("d-none");
        alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();
      form.classList.remove("was-validated");
    });
  }

  function initStatCounters() {
    const counters = document.querySelectorAll("[data-count-target]");
    if (!counters.length) return;

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function animateCounter(el) {
      if (el.dataset.counted === "true") return;
      el.dataset.counted = "true";

      const target = parseInt(el.getAttribute("data-count-target"), 10);
      const prefix = el.getAttribute("data-count-prefix") || "";
      const suffix = el.getAttribute("data-count-suffix") || "";

      if (Number.isNaN(target) || prefersReducedMotion) {
        el.textContent = prefix + target + suffix;
        return;
      }

      const duration = 1400;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = prefix + current + suffix;

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = prefix + target + suffix;
        }
      }

      el.textContent = prefix + "0" + suffix;
      requestAnimationFrame(tick);
    }

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries, obs) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  animateCounter(entry.target);
                  obs.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.1 }
          )
        : null;

    counters.forEach((counter) => {
      const rect = counter.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120 || !observer) {
        animateCounter(counter);
      } else {
        observer.observe(counter);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNavbarScroll();
    initContactForm();
    initStatCounters();
  });
})();
