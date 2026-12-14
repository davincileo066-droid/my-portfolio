// =========================================================
// Personal Portfolio - script.js
// Handles: mobile menu, active nav link, scroll animations,
// and turning your phone/email text into working links.
// =========================================================

// Tell the CSS that JavaScript is running (used for the skill-bar animation)
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  // ---------- Mobile menu ----------
  function setMenu(open) {
    navMenu.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  navToggle.addEventListener("click", () => {
    setMenu(!navMenu.classList.contains("open"));
  });

  // Close the menu after tapping a link
  navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

  // Close the menu with the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  // ---------- Highlight the nav link of the section on screen ----------
  function setActive(id) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function updateActiveLink() {
    const marker = window.scrollY + window.innerHeight * 0.35;
    let current = sections[0].id;

    sections.forEach((section) => {
      if (marker >= section.offsetTop) current = section.id;
    });

    // At the very bottom of the page, always highlight the last section
    const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 4;
    if (atBottom) current = sections[sections.length - 1].id;

    setActive(current);
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  window.addEventListener("resize", updateActiveLink);
  updateActiveLink();

  // ---------- Reveal cards (and fill skill bars) when they scroll into view ----------
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("is-hidden");
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
          // clear the stagger delay afterwards so hover effects stay instant
          setTimeout(() => { entry.target.style.transitionDelay = ""; }, 1300);
        });
      },
      { threshold: 0.2 }
    );

    revealItems.forEach((item, index) => {
      // small stagger so cards in a row do not all pop at once
      item.style.transitionDelay = (index % 3) * 90 + "ms";
      item.classList.add("is-hidden");
      observer.observe(item);
    });
  } else {
    // Very old browsers: just show everything
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // ---------- Make phone and email clickable ----------
  // You only edit the text in index.html; the links are built from it.
  document.querySelectorAll("[data-contact]").forEach((link) => {
    const valueEl = link.querySelector(".contact-value");
    if (!valueEl) return;
    const value = valueEl.textContent.trim();

    // Leave the placeholder text alone until you replace it
    if (value.startsWith("[")) return;

    if (link.dataset.contact === "phone") {
      link.href = "tel:" + value.replace(/[^\d+]/g, "");
    } else if (link.dataset.contact === "email") {
      link.href = "mailto:" + value;
    }
  });
});
