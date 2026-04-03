/* ============================================================
   PORTFOLIO — script.js
   Dynamic rendering, animations, form validation
   ============================================================ */

// ─────────────── CENTRAL PROFILE CONFIG ───────────────
// Edit this single object to update all personal data site-wide.
// All personal info is dynamically injected from here — no HTML edits needed.
const profile = {
  name: "Manikandan.K",
  email: "kmanikandan2979@gmail.com",
  linkedin: "https://www.linkedin.com/in/manikandan-k-aa4478381",
  github: "https://github.com/igkidoo",
};

// ─────────────── CUSTOM ICONS FOR LUCIDE (Brand icons) ───────────────
// Lucide's `createIcons()` expects icon nodes in the form:
//   [ ["path", { d: "..." }], ["rect", {...}], ... ]
// i.e. no outer ["svg", {...}, children] wrapper.
const missingBrandIcons = {
  Github: [
    ["path", { d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" }],
    ["path", { d: "M9 18c-4.51 2-5-2-7-2" }],
  ],
  Linkedin: [
    ["path", { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" }],
    ["rect", { width: "4", height: "12", x: "2", y: "9" }],
    ["circle", { cx: "4", cy: "4", r: "2" }],
  ],
};

// Helper: Safely merge lucide icons without passing module functions
function getLucideIcons() {
  if (!window.lucide) return {};
  const icons = {};
  for (const key in window.lucide) {
    if (Array.isArray(window.lucide[key])) {
      icons[key] = window.lucide[key];
    }
  }
  return { ...icons, ...missingBrandIcons };
}

// ─────────────── AUTO-BIND PROFILE DATA ───────────────
(function bindProfile() {
  // Helper: safely set textContent
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Helper: safely set innerHTML
  const setHTML = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  // Helper: safely set href + text on a link
  const setLink = (id, href) => {
    const el = document.getElementById(id);
    if (el) el.href = href;
  };

  // Navbar logo
  setHTML("navbar-logo", `&lt;${profile.name} /&gt;`);

  // Hero name
  setText("hero-name", profile.name);

  // Footer
  setHTML("footer-logo", `&lt;${profile.name} /&gt;`);
  setHTML("footer-text", `Designed &amp; built with ❤️ by ${profile.name}`);
  setText("footer-copyright", `© ${new Date().getFullYear()} ${profile.name}. All rights reserved.`);

  // Contact email
  const emailEl = document.getElementById("contact-email");
  if (emailEl) {
    emailEl.href = `mailto:${profile.email}`;
    emailEl.textContent = profile.email;
  }

  // Social links (dynamic binding)
  const githubLink = document.getElementById("social-github");
  if (githubLink) githubLink.href = profile.github;

  const linkedinLink = document.getElementById("social-linkedin");
  if (linkedinLink) linkedinLink.href = profile.linkedin;

  // Page title
  document.title = `${profile.name} | Portfolio — Software Developer & LLM Enthusiast`;
})();

// Centralized Lucide icon initialization:
// - First run uses our merged icon set so brand icons render.
// - Then we run the required `lucide.createIcons()` snippet.
function initLucideIcons() {
  if (!window.lucide) return;

  lucide.createIcons({
    attrs: { class: "lucide lucide-icon" },
    icons: getLucideIcons(),
  });

  // Prevent `lucide.createIcons()` (no args) from warning/replacing brand svgs
  // if the CDN doesn't include them.
  document
    .querySelectorAll('svg[data-lucide="github"], svg[data-lucide="linkedin"]')
    .forEach((svg) => svg.removeAttribute("data-lucide"));

  // Required snippet: ensure it runs after load and after dynamic rendering.
  if (window.lucide) {
    lucide.createIcons();
  }
}

// ─────────────── DATA: SKILLS ───────────────
// Edit this array to add/update skills — no HTML changes needed
const skills = [
  { name: "HTML",              icon: "🌐", level: 90, label: "Advanced"     },
  { name: "CSS",               icon: "🎨", level: 85, label: "Advanced"     },
  { name: "JavaScript",        icon: "⚡", level: 75, label: "Intermediate" },
  { name: "Python",            icon: "🐍", level: 65, label: "Basic"        },
  { name: "LLM / AI Basics",   icon: "🤖", level: 60, label: "Exploring"   },
  { name: "Git & GitHub",      icon: "📦", level: 70, label: "Intermediate" },
  { name: "Responsive Design", icon: "📱", level: 80, label: "Advanced"     },
  { name: "Problem Solving",   icon: "🧩", level: 75, label: "Intermediate" },
];

// ─────────────── DATA: PROJECTS ───────────────
// Edit this array to add new projects — cards render automatically
const projects = [
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio built with vanilla HTML, CSS & JS featuring smooth animations, glassmorphism, and dynamic content rendering.",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "#",
    githubUrl: "https://github.com/",
    icon: "globe",
  },
  {
    title: "AI Chatbot Interface",
    description:
      "A clean chatbot UI prototype that simulates conversations with an LLM. Includes message history, typing indicators, and theme support.",
    tech: ["HTML", "CSS", "JavaScript", "LLM API"],
    liveUrl: "#",
    githubUrl: "https://github.com/",
    icon: "bot",
  },
  {
    title: "Task Manager App",
    description:
      "A productivity app with task CRUD operations, priority levels, due dates, and local storage persistence. Fully responsive design.",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "#",
    githubUrl: "https://github.com/",
    icon: "check-square",
  },
  {
    title: "Weather Dashboard",
    description:
      "Real-time weather dashboard fetching data from a public API with location search, 5-day forecasts, and beautiful data visualizations.",
    tech: ["JavaScript", "REST API", "CSS"],
    liveUrl: "#",
    githubUrl: "https://github.com/",
    icon: "cloud-sun",
  },
];

// ─────────────── TYPED TEXT EFFECT ───────────────
const typedPhrases = [
  "LLM Enthusiast",
  "Web Developer",
  "Creative Thinker",
  "Problem Solver",
  "Tech Explorer",
];

(function initTypedEffect() {
  const el = document.getElementById("typed-text");
  if (!el) return;

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const typeSpeed = 80;
  const deleteSpeed = 40;
  const pauseEnd = 1800;

  function tick() {
    const current = typedPhrases[phraseIdx];
    if (isDeleting) {
      el.textContent = current.substring(0, charIdx--);
      if (charIdx < 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % typedPhrases.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, deleteSpeed);
    } else {
      el.textContent = current.substring(0, charIdx++);
      if (charIdx > current.length) {
        isDeleting = true;
        setTimeout(tick, pauseEnd);
        return;
      }
      setTimeout(tick, typeSpeed);
    }
  }
  tick();
})();

// ─────────────── RENDER SKILLS ───────────────
(function renderSkills() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  grid.classList.add("reveal-stagger");
  grid.innerHTML = skills
    .map(
      (s) => `
    <div class="skill-card">
      <span class="skill-card__icon">${s.icon}</span>
      <h3 class="skill-card__name">${s.name}</h3>
      <div class="skill-card__bar">
        <div class="skill-card__bar-fill" data-width="${s.level}"></div>
      </div>
      <span class="skill-card__level">${s.level}% — ${s.label}</span>
    </div>`
    )
    .join("");
})();

// ─────────────── RENDER PROJECTS ───────────────
(function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.classList.add("reveal-stagger");
  grid.innerHTML = projects
    .map(
      (p) => `
    <div class="project-card">
      <div class="project-card__image">
        <div class="project-card__image-icon">
          <i data-lucide="${p.icon}"></i>
        </div>
      </div>
      <div class="project-card__body">
        <h3 class="project-card__title">${p.title}</h3>
        <p class="project-card__description">${p.description}</p>
        <div class="project-card__tech">
          ${p.tech.map((t) => `<span class="project-card__tech-tag">${t}</span>`).join("")}
        </div>
        <div class="project-card__links">
          <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-card__link">
            <i data-lucide="external-link"></i> Live
          </a>
          <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-card__link">
            <i data-lucide="github"></i> Code
          </a>
        </div>
      </div>
    </div>`
    )
    .join("");

  // Re-init lucide icons for dynamically rendered content
  initLucideIcons();
})();

// ─────────────── LOADER ───────────────
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 600);
    setTimeout(() => (loader.style.display = "none"), 1100);
  }

  // Init lucide icons after page load
  initLucideIcons();
});

// ─────────────── NAVBAR: SCROLL EFFECT ───────────────
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  // Navbar background
  if (navbar) {
    navbar.classList.toggle("scrolled", scrollY > 60);
  }

  // Back-to-top visibility
  if (backToTop) {
    backToTop.classList.toggle("visible", scrollY > 500);
  }

  // Active nav link
  updateActiveNavLink();
});

// Back to top click
if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ─────────────── NAVBAR: ACTIVE LINK ───────────────
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar__link");
  let current = "";

  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === current);
  });
}

// ─────────────── NAVBAR: HAMBURGER ───────────────
const hamburger = document.getElementById("navbar-hamburger");
const navLinks = document.getElementById("navbar-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
    hamburger.setAttribute(
      "aria-expanded",
      hamburger.classList.contains("active")
    );
  });

  // Close menu on link click
  navLinks.querySelectorAll(".navbar__link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

// ─────────────── THEME TOGGLE ───────────────
const themeToggle = document.getElementById("theme-toggle");

(function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  if (saved) {
    document.documentElement.setAttribute("data-theme", saved);
  }
})();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

// ─────────────── INTERSECTION OBSERVER: REVEALS ───────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        // Animate skill bar fills
        entry.target.querySelectorAll(".skill-card__bar-fill").forEach((bar) => {
          const w = bar.dataset.width;
          if (w) bar.style.width = w + "%";
        });

        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal, .reveal-stagger").forEach((el) => {
  revealObserver.observe(el);
});

// ─────────────── HERO CANVAS: PARTICLE BACKGROUND ───────────────
(function initHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, particles;
  const PARTICLE_COUNT = 80;
  const MAX_DIST = 120;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 2 + 0.5,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const isLight =
      document.documentElement.getAttribute("data-theme") === "light";
    const dotColor = isLight ? "80, 80, 80" : "180, 180, 180";
    const lineColor = isLight ? "120, 120, 120" : "140, 140, 140";

    particles.forEach((p, i) => {
      // Move
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dotColor}, 0.5)`;
      ctx.fill();

      // Draw connections
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${lineColor}, ${0.15 * (1 - dist / MAX_DIST)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });
})();

// ─────────────── CONTACT FORM VALIDATION ───────────────
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById("form-name");
    const email = document.getElementById("form-email");
    const message = document.getElementById("form-message");
    const errName = document.getElementById("error-name");
    const errEmail = document.getElementById("error-email");
    const errMessage = document.getElementById("error-message");
    const success = document.getElementById("form-success");

    // Reset
    [name, email, message].forEach((f) => f.classList.remove("error"));
    [errName, errEmail, errMessage].forEach((e) => (e.textContent = ""));

    // Name
    if (!name.value.trim()) {
      name.classList.add("error");
      errName.textContent = "Please enter your name.";
      valid = false;
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      email.classList.add("error");
      errEmail.textContent = "Please enter your email.";
      valid = false;
    } else if (!emailRegex.test(email.value.trim())) {
      email.classList.add("error");
      errEmail.textContent = "Please enter a valid email address.";
      valid = false;
    }

    // Message
    if (!message.value.trim()) {
      message.classList.add("error");
      errMessage.textContent = "Please enter a message.";
      valid = false;
    } else if (message.value.trim().length < 10) {
      message.classList.add("error");
      errMessage.textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    if (valid) {
      // Open user's email client via mailto (no backend required)
      success.classList.add("show");

      const subject = encodeURIComponent(
        `Portfolio message from ${name.value.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${name.value.trim()}\nEmail: ${email.value.trim()}\n\nMessage:\n${message.value.trim()}`
      );

      // Trigger mail client with a pre-filled message.
      // Using an `a[href^=mailto]` click avoids `file://` + iframe navigation warnings.
      const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      const a = document.createElement("a");
      a.href = mailtoUrl;
      // If the page is being rendered inside an iframe (common with previews),
      // `_top` prevents the browser from trying to navigate the iframe itself.
      a.target = "_top";
      a.rel = "noopener noreferrer";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();

      contactForm.reset();
      setTimeout(() => success.classList.remove("show"), 5000);
    }
  });
}

// ─────────────── SMOOTH SCROLL FOR ANCHOR LINKS ───────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
