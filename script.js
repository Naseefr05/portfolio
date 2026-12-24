/* ==========================================================================
   Hirael Portfolio Interactions
   Preloader count-up, cycling italic hero role, scroll reveals, stats
   count-up, asymmetric Bento filtering, pill row filtering, modal & copy.
   ========================================================================== */

const PROJECT_DETAILS = {
  "ayurvedic-plant": {
    meta: "CASE 01 · MINI PROJECT · AI / ML & FLASK",
    title: "AI-Based Ayurvedic Medicinal Plant Identification System",
    summary:
      "A real-time Flask web application powered by a MobileNetV2 transfer learning model that identifies 21 Ayurvedic medicinal plant species from leaf images, paired with a phytochemical knowledge base and confidence-threshold validation.",
    highlights: [
      "Achieved 96.8% Top-1 classification accuracy across 21 Ayurvedic medicinal plant species using MobileNetV2 transfer learning.",
      "Added confidence-threshold validation to reduce unreliable predictions on uncertain or out-of-distribution leaf images.",
      "Integrated a phytochemical knowledge base so users can look up medicinal properties and usage immediately after identification.",
      "Deployed as a real-time Flask web app in collaboration with a 4-member engineering team."
    ],
    tags: ["Python", "MobileNetV2", "Transfer Learning", "Flask", "Computer Vision"],
    links: [
      { label: "GitHub Profile", href: "https://github.com/Naseefr05", primary: true }
    ]
  },
  "cardio-assist": {
    meta: "CASE 02 · MICRO PROJECT · AI / ML & FULL-STACK",
    title: "CardioAssist — AI-Based Cardiac Risk Prediction System",
    summary:
      "An AI-powered cardiovascular risk assessment tool that evaluates patient risk through a structured questionnaire and machine learning model, automatically generating diagnostic PDF reports to support faster pre-visit consultations.",
    highlights: [
      "Owned data preprocessing, Random Forest model development, Flask backend integration, and automated report generation.",
      "Built an intuitive web questionnaire using HTML, CSS, and JavaScript backed by Python and Pandas.",
      "Automated diagnostic PDF report creation, cutting consultation prep time and improving pre-visit patient assessment."
    ],
    tags: ["Python", "Flask", "Random Forest", "Pandas", "HTML/CSS", "JavaScript", "Git"],
    links: [
      { label: "GitHub Profile", href: "https://github.com/Naseefr05", primary: true }
    ]
  },
  "alzheimer-assist": {
    meta: "CASE 03 · 2026 · AI / ML & HEALTHCARE",
    title: "Alzheimer Patient Assistance & Prediction System",
    summary:
      "An AI-assisted healthcare system designed to combine early Alzheimer's risk prediction with practical day-to-day patient and caregiver assistance.",
    highlights: [
      "Combines machine learning-based Alzheimer's risk prediction with supportive cognitive care workflows.",
      "Built with an accessible patient- and caregiver-friendly interface focused on daily reminders, guidance, and monitoring.",
      "Designed to help support early awareness, structured follow-up, and easier coordination of care."
    ],
    tags: ["Python", "Machine Learning", "Prediction", "Patient Assistance", "Healthcare AI"],
    links: [
      { label: "GitHub Profile", href: "https://github.com/Naseefr05", primary: true }
    ]
  },
  "pulppaya-web": {
    meta: "CASE 04 · COMMUNITY CONTRIBUTION · WEB",
    title: "Pulppaya Community Website",
    summary:
      "A collaborative web development initiative created for the Pulppaya community in Killimangalam, focused on providing an accessible and well-organized digital presence.",
    highlights: [
      "Contributed as a team member across layout, content organization, and responsive front-end presentation.",
      "Delivered a practical community resource recognized as part of academic achievements."
    ],
    tags: ["HTML / CSS", "JavaScript", "Team Collaboration"],
    links: [
      { label: "GitHub Profile", href: "https://github.com/Naseefr05", primary: true }
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initYear();
  initHeroRoleCycle();
  initMobileNav();
  initActiveNavTracking();
  initRevealAnimations();
  initIconSet();
  initStatsCountUp();
  initProjectFilters();
  initTimelineFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
});

function initPreloader() {
  const preloader = document.getElementById("preloader");
  const wordEl = document.getElementById("preloaderWord");
  const barEl = document.getElementById("preloaderBar");
  if (!preloader) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    preloader.classList.add("is-done");
    return;
  }

  const words = ["Intelligence", "Systems", "Craft"];
  let wordIndex = 0;

  const wordTimer = setInterval(() => {
    if (!wordEl) return;
    wordEl.style.opacity = "0";
    setTimeout(() => {
      wordIndex = (wordIndex + 1) % words.length;
      wordEl.textContent = words[wordIndex];
      wordEl.style.opacity = "1";
    }, 180);
  }, 620);

  const start = performance.now();
  const duration = 2000;

  const step = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    if (barEl) barEl.style.width = `${Math.round(eased * 100)}%`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      clearInterval(wordTimer);
      setTimeout(() => preloader.classList.add("is-done"), 160);
    }
  };

  requestAnimationFrame(step);
}

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function initHeroRoleCycle() {
  const el = document.getElementById("heroRole");
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const roles = ["AI Engineer", "Data Scientist", "ML Builder", "Creative Dev"];
  let idx = 0;

  setInterval(() => {
    el.classList.add("is-switching");
    setTimeout(() => {
      idx = (idx + 1) % roles.length;
      el.textContent = roles[idx];
      el.classList.remove("is-switching");
    }, 320);
  }, 2800);
}

function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileNav");
  if (!toggle || !drawer) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    drawer.hidden = true;
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    drawer.hidden = isOpen;
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 640) closeMenu();
  });
}

function initActiveNavTracking() {
  const navLinks = Array.from(document.querySelectorAll(".pill-links .nav-link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === activeId);
        });
      });
    },
    { rootMargin: "-38% 0px -52% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

function initRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

function initIconSet() {
  const grid = document.getElementById("iconSet");
  if (!grid) return;

  const items = grid.querySelectorAll(".icon-set__item");
  items.forEach((item, index) => {
    item.style.setProperty("--stagger", `${index * 80}ms`);
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    grid.classList.add("is-visible");
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        grid.classList.add("is-visible");
        obs.unobserve(grid);
      });
    },
    { threshold: 0.15 }
  );

  observer.observe(grid);
}

function initStatsCountUp() {
  const nums = document.querySelectorAll("[data-count-to]");
  if (!nums.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.countTo || 0);
        const decimals = Number(el.dataset.decimals || 0);
        const suffix = el.dataset.suffix || "";
        const duration = 1100;
        const start = performance.now();

        const animate = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals) + suffix;
          if (p < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        obs.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );

  nums.forEach((el) => observer.observe(el));
}

function initProjectFilters() {
  const pills = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".bento-card");
  const empty = document.getElementById("projectsEmpty");
  if (!pills.length || !cards.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;

      pills.forEach((btn) => {
        const active = btn === pill;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) visibleCount += 1;
      });

      if (empty) empty.hidden = visibleCount > 0;
    });
  });
}

function initTimelineFilters() {
  const pills = document.querySelectorAll("[data-timeline-filter]");
  const items = document.querySelectorAll(".exp-row");
  if (!pills.length || !items.length) return;

  const applyFilter = (filter) => {
    pills.forEach((btn) => {
      const active = btn.dataset.timelineFilter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    items.forEach((item) => {
      const match = item.dataset.kind === filter;
      item.classList.toggle("is-hidden", !match);
      if (match) item.classList.add("is-visible");
    });
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      applyFilter(pill.dataset.timelineFilter);
    });
  });

  const initial = document.querySelector("[data-timeline-filter].is-active")?.dataset.timelineFilter || "work";
  applyFilter(initial);
}

function initProjectModal() {
  const backdrop = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalClose");
  const metaEl = document.getElementById("modalMeta");
  const titleEl = document.getElementById("modalTitle");
  const summaryEl = document.getElementById("modalSummary");
  const highlightsEl = document.getElementById("modalHighlights");
  const tagsEl = document.getElementById("modalTags");
  const actionsEl = document.getElementById("modalActions");
  if (!backdrop) return;

  let lastFocused = null;

  const openModal = (projectId) => {
    const project = PROJECT_DETAILS[projectId];
    if (!project) return;

    lastFocused = document.activeElement;
    metaEl.textContent = project.meta;
    titleEl.textContent = project.title;
    summaryEl.textContent = project.summary;

    highlightsEl.innerHTML = "";
    project.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      highlightsEl.appendChild(li);
    });

    tagsEl.innerHTML = "";
    project.tags.forEach((tag) => {
      const li = document.createElement("li");
      li.textContent = tag;
      tagsEl.appendChild(li);
    });

    actionsEl.innerHTML = "";
    project.links.forEach((link) => {
      const a = document.createElement("a");
      a.href = link.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = link.primary ? "btn btn--primary" : "btn btn--ghost";
      a.textContent = link.label;
      actionsEl.appendChild(a);
    });

    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "btn btn--ghost";
    dismiss.textContent = "Close";
    dismiss.addEventListener("click", closeModal);
    actionsEl.appendChild(dismiss);

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  document.querySelectorAll("[data-open-project]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.openProject);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !backdrop.hidden) closeModal();
  });
}

function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const email = btn.dataset.email || "naseefr05@gmail.com";
    await copyText(email);
    const original = btn.textContent;
    btn.textContent = "Copied";
    showToast(`Copied ${email} to clipboard`);
    setTimeout(() => {
      btn.textContent = original;
    }, 1800);
  });
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement("textarea");
    input.value = text;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  const recipientEmail = document.getElementById("copyEmailBtn")?.dataset.email || "naseefr05@gmail.com";

  const setError = (inputId, errId, message) => {
    const field = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
    if (err) err.textContent = message;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim() || `Portfolio Inquiry from ${name || "Visitor"}`;
    const message = form.message.value.trim();

    let valid = true;

    if (!name) {
      setError("contactName", "nameError", "Please enter your name.");
      valid = false;
    } else {
      setError("contactName", "nameError", "");
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("contactEmail", "emailError", "Please enter a valid email address.");
      valid = false;
    } else {
      setError("contactEmail", "emailError", "");
    }

    if (message.length < 10) {
      setError("contactMessage", "messageError", "Please share a short message (at least 10 characters).");
      valid = false;
    } else {
      setError("contactMessage", "messageError", "");
    }

    if (!valid) {
      statusEl.hidden = true;
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    statusEl.innerHTML = "";
    const msg = document.createElement("span");
    msg.textContent = "Your message is ready. Choose how you'd like to send it:";

    const actions = document.createElement("div");
    actions.className = "form-status__actions";

    const gmailBtn = document.createElement("a");
    gmailBtn.href = gmailUrl;
    gmailBtn.target = "_blank";
    gmailBtn.rel = "noopener";
    gmailBtn.className = "btn btn--primary";
    gmailBtn.textContent = "Open in Gmail ↗";

    const mailBtn = document.createElement("a");
    mailBtn.href = mailtoUrl;
    mailBtn.className = "btn btn--ghost";
    mailBtn.textContent = "Open Mail App";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn--ghost";
    copyBtn.textContent = "Copy Message";
    copyBtn.addEventListener("click", async () => {
      await copyText(`To: ${recipientEmail}\nSubject: ${subject}\n\n${body}`);
      showToast("Message copied to clipboard");
    });

    actions.appendChild(gmailBtn);
    actions.appendChild(mailBtn);
    actions.appendChild(copyBtn);
    statusEl.appendChild(msg);
    statusEl.appendChild(actions);
    statusEl.hidden = false;

    showToast("Message ready to send");
    form.reset();
  });
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}
