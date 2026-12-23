(() => {
  const PROJECTS = {
    "jk-batteries": {
      num: "Project 01",
      type: "Client Project",
      area: "Web Application Development",
      title: "JK Batteries — Client Web Application Project",
      image: "./assets/jk_batteries.jpg",
      imageAlt: "Minimalist studio presentation of an industrial battery unit for the JK Batteries client web application project",
      overview:
        "A client web application project developed for JK Batteries, focused on presenting information clearly and supporting practical user workflows through a clean, accessible web interface.",
      highlights: [
        "Structured the application layout and navigation to match client requirements and improve usability.",
        "Applied responsive design principles so content remains consistent and readable across desktop and mobile viewports.",
        "Focused on visual hierarchy, clear information flow, and maintainable page structure suited to business use."
      ],
      note:
        "Note: Live URL, repository link, specific framework stack, and project year can be added here once available."
    },
    "gps-tracker": {
      num: "Project 02",
      type: "Tamil Nadu Govt. Initiative",
      area: "Smart Tracking & Embedded Systems",
      title: "GPS-Enabled Smart Tracking System with Engine Immobilizer",
      image: "./assets/gps_tracker.jpg",
      imageAlt: "Compact matte black and brushed aluminum GPS tracking module resting on topographic paper",
      overview:
        "A Tamil Nadu Government initiative integrating GPS-enabled smart tracking with an engine immobilizer system to enhance vehicle monitoring, location visibility, and anti-theft protection.",
      highlights: [
        "Combines real-time location tracking concepts with controlled engine immobilization for stronger vehicle security.",
        "Connects Electrical & Electronics Engineering fundamentals with practical smart-monitoring system design.",
        "Built under a Tamil Nadu Government initiative focused on safety, security, and reliable tracking."
      ],
      note:
        "Note: Hardware module specifications, timeline, and deployment outcomes can be added here as documentation is finalized."
    },
    "portfolio": {
      num: "Project 03",
      type: "Personal Project",
      area: "Web Development",
      title: "Responsive Personal Portfolio Website",
      image: "./assets/portfolio_design.jpg",
      imageAlt: "Overhead flatlay of responsive web wireframe sketches with ruler and drafting pen on warm paper",
      overview:
        "Designed a personal portfolio website concept to present a developer profile, technical skills, education, and project information in a clean, accessible layout adapted for desktop, tablet, and mobile screens.",
      highlights: [
        "Created a structured page layout with sections for profile, skills, education, and projects.",
        "Used HTML to organise content and CSS to establish visual hierarchy, spacing, typography, and colour consistency.",
        "Applied responsive layout principles so content can adjust smoothly to different screen sizes.",
        "Planned simple navigation and readable content flow to help visitors find information quickly.",
        "Reviewed the layout for consistency and usability across common viewport sizes."
      ],
      note:
        "Technologies: HTML, CSS, responsive web design principles. Outcome: Live portfolio template ready for publishing with a custom domain or GitHub Pages URL."
    }
  };

  // Allow self-contained builds to inject base64 images via window.__PORTFOLIO_IMAGES__
  if (window.__PORTFOLIO_IMAGES__) {
    Object.keys(PROJECTS).forEach((id) => {
      const key = id === "jk-batteries" ? "jk_batteries" : id === "gps-tracker" ? "gps_tracker" : "portfolio_design";
      if (window.__PORTFOLIO_IMAGES__[key]) {
        PROJECTS[id].image = window.__PORTFOLIO_IMAGES__[key];
      }
    });
  }

  // Theme handling
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = (() => {
    try { return localStorage.getItem("sarathy-theme"); } catch { return null; }
  })();
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  if (initialTheme === "dark") root.setAttribute("data-theme", "dark");

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    if (next === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    try { localStorage.setItem("sarathy-theme", next); } catch {}
  });

  // Mobile nav menu
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  menuBtn?.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  // Copy helper
  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(`${label} copied`);
    }
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.copy, btn.dataset.label || "Text");
    });
  });

  // Project filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Project modal
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImage = document.getElementById("modal-image");
  const modalNum = document.getElementById("modal-num");
  const modalType = document.getElementById("modal-type");
  const modalArea = document.getElementById("modal-area");
  const modalTitle = document.getElementById("modal-title");
  const modalOverview = document.getElementById("modal-overview");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalNote = document.getElementById("modal-note");
  let lastFocused = null;

  function openModal(id) {
    const data = PROJECTS[id];
    if (!data || !modal) return;
    lastFocused = document.activeElement;
    modalImage.src = data.image;
    modalImage.alt = data.imageAlt;
    modalNum.textContent = data.num;
    modalType.textContent = data.type;
    modalArea.textContent = data.area;
    modalTitle.textContent = data.title;
    modalOverview.textContent = data.overview;
    modalHighlights.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });
    modalNote.textContent = data.note;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  document.querySelectorAll("[data-project-id]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.projectId));
  });
  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) {
      closeModal();
    }
  });

  // Contact form (mailto + copy)
  const form = document.getElementById("contact-form");
  const copyDraftBtn = document.getElementById("copy-draft-btn");

  function getDraft() {
    const name = document.getElementById("sender-name").value.trim();
    const subject = document.getElementById("msg-subject").value.trim();
    const message = document.getElementById("msg-body").value.trim();
    return { name, subject, message };
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, subject, message } = getDraft();
    const body = `${message}\n\n— ${name}`;
    const mailto = `mailto:sarathyjk.896@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    showToast("Opening email client...");
  });

  copyDraftBtn?.addEventListener("click", () => {
    const { name, subject, message } = getDraft();
    if (!name && !subject && !message) {
      showToast("Fill in a message first");
      return;
    }
    const text = `To: sarathyjk.896@gmail.com\nSubject: ${subject || "Inquiry"}\n\n${message}\n\n— ${name || ""}`.trim();
    copyText(text, "Message draft");
  });

  // Scroll spy
  const navLinks = document.querySelectorAll(".nav-links .nav-link");
  const sections = Array.from(navLinks).map((link) => {
    const id = link.getAttribute("href").slice(1);
    return document.getElementById(id);
  }).filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => {
              l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
