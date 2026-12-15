// Sahil Rohail - Portfolio
// All content is in this object, so updating text is easy.

const PORTFOLIO_DATA = {
  name: "Sahil Rohail",
  email: "sahilrohail40@gmail.com",
  whatsappNumber: "923443273643",
  heroImage: "Sahil_ROhail.png",
  aboutImage: "myPhoto.jpeg",

  roles: [
    "Frontend Web Developer",
    "Java & OOP Programmer",
    "Freelance Website Builder",
    "BS Software Engineering Student"
  ],

  heroBio: "I build fast, mobile-friendly websites for businesses, gyms, restaurants and professionals — clean design, clean code, and direct WhatsApp inquiries from day one.",

  aboutDescription: "I am Sahil Rohail, a BS Software Engineering student at the University of Sindh with practical experience in Java, Object-Oriented Programming (OOP) and modern Frontend Web Development using HTML, CSS and JavaScript.",

  aboutGoals: "My goal is to bridge strong software engineering fundamentals with clean, user-friendly web design — helping local businesses establish a trustworthy online presence while continuously growing as a developer.",

  socials: [
    { label: "GitHub", url: "https://github.com/sahilrohail" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sahil-rohail" },
    { label: "X (Twitter)", url: "https://x.com/sahilrohail40" }
  ],

  skills: [
    {
      category: "Programming",
      description: "Writing structured, maintainable and object-oriented code.",
      items: ["Java", "OOP"]
    },
    {
      category: "Frontend",
      description: "Crafting clean, interactive and accessible web interfaces.",
      items: ["HTML", "CSS", "JavaScript"]
    },
    {
      category: "Development Tools",
      description: "Version control, repository hosting and daily coding environments.",
      items: ["Git", "GitHub", "VS Code", "Eclipse"]
    },
    {
      category: "Other Skills",
      description: "Ensuring every website works seamlessly across devices and solves real user needs.",
      items: ["Responsive Design", "Problem Solving"]
    }
  ],

  projects: [
    {
      title: "Library Management System (LMS)",
      category: "java",
      categoryLabel: "Java & OOP",
      image: "assets/project-lms.png",
      image: "assets/project-amazon.png",
      image: "assets/project-chatbot.png",
      image: "assets/project-java-suite.png",
      icon: "☕",
      description: "Object-oriented Java desktop application built in Eclipse for managing book records, student borrowing and returns, and library inventory.",
      tech: ["Java", "OOP", "Eclipse"],
      liveUrl: "",
      githubUrl: "https://github.com/sahilrohail"
    },
    {
      title: "Amazon E-Commerce Frontend Clone",
      category: "frontend",
      categoryLabel: "Frontend Web",
      icon: "🌐",
      description: "Responsive storefront clone recreating Amazon's navigation header, category grid and product showcase cards using semantic HTML and CSS.",
      tech: ["HTML", "CSS", "Responsive Design"],
      liveUrl: "",
      githubUrl: "https://github.com/sahilrohail"
    },
    {
      title: "AI Automation Chatbot Prototype",
      category: "ai",
      categoryLabel: "AI & Programming",
      icon: "🤖",
      description: "Conversational assistant prototype built to handle common customer inquiries and automate repetitive response workflows.",
      tech: ["JavaScript", "HTML", "CSS", "Problem Solving"],
      liveUrl: "",
      githubUrl: "https://github.com/sahilrohail"
    },
    {
      title: "Java & OOP Core Program Suite",
      category: "java",
      categoryLabel: "Java & OOP",
      icon: "☕",
      description: "Structured collection of Java programs demonstrating classes, inheritance, polymorphism, file handling and algorithmic problem solving.",
      tech: ["Java", "OOP", "Problem Solving", "Git"],
      liveUrl: "",
      githubUrl: "https://github.com/sahilrohail"
    }
  ],

  journey: [
    {
      period: "CURRENTLY PURSUING",
      title: "BS Software Engineering — University of Sindh",
      description: "Building a strong academic foundation in software design, Object-Oriented Programming, data structures and web engineering."
    },
    {
      period: "ACADEMIC & CORE PROGRAMMING",
      title: "Java & Object-Oriented Systems",
      description: "Developed desktop software including a Library Management System and structured Java OOP problem-solving suites using Eclipse and Git."
    },
    {
      period: "WEB DEVELOPMENT & FREELANCING",
      title: "Responsive Frontend & Business Websites",
      description: "Focused on building fast, mobile-responsive websites with HTML, CSS and JavaScript tailored for local businesses, gyms and restaurants."
    }
  ],

  services: [
    {
      tag: "Service 01",
      title: "Business Websites",
      features: ["Modern business websites", "Responsive layouts for all phones", "Contact form & WhatsApp integration"],
      ctaText: "Get Free Demo",
      waMessage: "Hi Sahil, I am interested in a Business Website. Can we discuss a free demo?"
    },
    {
      tag: "Service 02",
      title: "Restaurant Websites",
      features: ["Digital restaurant menus", "Clean food and menu presentation", "Direct WhatsApp ordering links"],
      ctaText: "Get Free Demo",
      waMessage: "Hi Sahil, I want a Restaurant Website with a digital menu and WhatsApp ordering."
    },
    {
      tag: "Service 03",
      title: "Gym & Fitness Websites",
      features: ["Professional gym websites", "Membership & package information", "Contact and inquiry integration"],
      ctaText: "Get Free Demo",
      waMessage: "Hi Sahil, I want a Gym & Fitness Website with membership details and WhatsApp inquiry."
    },
    {
      tag: "Service 04",
      title: "Personal Portfolios",
      features: ["Developer and student portfolios", "Professional personal branding", "Fast, responsive design"],
      ctaText: "Discuss Your Project",
      waMessage: "Hi Sahil, I want to build a Personal Portfolio website. Let's discuss my project."
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Hero and about content
  document.getElementById("nav-avatar").src = PORTFOLIO_DATA.heroImage;
  document.getElementById("hero-image").src = PORTFOLIO_DATA.heroImage;
  document.getElementById("about-image").src = PORTFOLIO_DATA.aboutImage;
  setText("hero-name", PORTFOLIO_DATA.name);
  setText("hero-bio", PORTFOLIO_DATA.heroBio);
  setText("about-description", PORTFOLIO_DATA.aboutDescription);
  setText("about-goals", PORTFOLIO_DATA.aboutGoals);
  setText("contact-email-text", PORTFOLIO_DATA.email);
  setText("year", new Date().getFullYear());

  const socialRow = document.getElementById("hero-socials");
  PORTFOLIO_DATA.socials.forEach((soc) => {
    const a = document.createElement("a");
    a.href = soc.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = "social-chip";
    a.textContent = soc.label;
    socialRow.appendChild(a);
  });

  // Skills
  const skillsContainer = document.getElementById("skills-container");
  PORTFOLIO_DATA.skills.forEach((group) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <h3>${group.category}</h3>
        <p>${group.description}</p>
      </div>
      <div class="tags">${group.items.map((s) => `<span class="tag">${s}</span>`).join("")}</div>
    `;
    skillsContainer.appendChild(card);
  });

  // Projects + popup
  const projectsContainer = document.getElementById("projects-container");
  const modal = document.getElementById("project-modal");

  function openProjectModal(project) {
    setText("modal-category", project.categoryLabel);
    setText("modal-title", project.title);
    setText("modal-desc", project.description);
    document.getElementById("modal-github").href = project.githubUrl;
    document.getElementById("modal-tech").innerHTML =
      project.tech.map((t) => `<span class="tag">${t}</span>`).join("");
    modal.hidden = false;
  }

  document.getElementById("modal-close").addEventListener("click", () => { modal.hidden = true; });
  document.getElementById("modal-inquire").addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) modal.hidden = true;
  });

  function renderProjects(filter = "all") {
    projectsContainer.innerHTML = "";
    const list = filter === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === filter);

    list.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "card project-card";

      const liveBtn = proj.liveUrl
        ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Live Demo</a>`
        : `<button type="button" class="btn btn-primary preview-btn">Live Demo</button>`;

      // Project image on gradient header (icon shows if image is missing)
      card.innerHTML = `
        <div class="project-thumb project-thumb-${proj.category}">
          <span class="project-icon" aria-hidden="true">${proj.icon}</span>
          <span class="project-thumb-label">${proj.categoryLabel}</span>
          <img src="${proj.image}" alt="${proj.title}" loading="lazy" decoding="async" onerror="this.remove()" />
        </div>
        <div class="project-body">
          <h3>${proj.title}</h3>
          <p class="project-desc">${proj.description}</p>
          <div class="project-footer">
            <div class="tags">${proj.tech.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
            <div class="project-actions">
              ${liveBtn}
              <a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">GitHub Repo</a>
            </div>
          </div>
        </div>
      `;

      const previewBtn = card.querySelector(".preview-btn");
      if (previewBtn) previewBtn.addEventListener("click", () => openProjectModal(proj));
      projectsContainer.appendChild(card);
    });
  }

  renderProjects();

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      renderProjects(btn.dataset.filter);
    });
  });

  // Journey
  const journeyContainer = document.getElementById("journey-container");
  PORTFOLIO_DATA.journey.forEach((item) => {
    const block = document.createElement("div");
    block.className = "timeline-item";
    block.innerHTML = `
      <div class="timeline-meta">${item.period}</div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    `;
    journeyContainer.appendChild(block);
  });

  // Services
  const servicesContainer = document.getElementById("services-container");
  PORTFOLIO_DATA.services.forEach((srv) => {
    const waUrl = `https://wa.me/${PORTFOLIO_DATA.whatsappNumber}?text=${encodeURIComponent(srv.waMessage)}`;
    const card = document.createElement("div");
    card.className = "service-card";
    card.innerHTML = `
      <div>
        <span class="service-tag">${srv.tag}</span>
        <h3>${srv.title}</h3>
        <ul class="service-list">${srv.features.map((f) => `<li>${f}</li>`).join("")}</ul>
      </div>
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-full">${srv.ctaText}</a>
    `;
    servicesContainer.appendChild(card);
  });

  // Typing effect
  let roleIndex = 0, charIndex = 0, isDeleting = false;
  const typedEl = document.getElementById("typed-role");

  function runTypewriter() {
    const current = PORTFOLIO_DATA.roles[roleIndex];
    typedEl.textContent = current.substring(0, charIndex);

    if (!isDeleting && charIndex < current.length) {
      charIndex++;
      setTimeout(runTypewriter, 75);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(runTypewriter, 40);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) roleIndex = (roleIndex + 1) % PORTFOLIO_DATA.roles.length;
      setTimeout(runTypewriter, isDeleting ? 1300 : 300);
    }
  }
  runTypewriter();

  // Theme toggle
  const themeBtn = document.getElementById("theme-toggle");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    themeBtn.textContent = theme === "dark" ? "🌙" : "☀️"; // moon in dark, sun in light
  }
  applyTheme(localStorage.getItem("portfolio-theme") || "dark");
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Toast + copy email
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("show");
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      showToast("Email copied: " + PORTFOLIO_DATA.email);
    } catch {
      showToast("Email: " + PORTFOLIO_DATA.email);
    }
  });

  // Mobile menu
  const navLinks = document.getElementById("nav-links");
  const menuBtn = document.getElementById("mobile-menu-btn");
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Contact form
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    formStatus.textContent = "";
    formStatus.className = "form-status";

    const nameVal = document.getElementById("sender-name").value.trim();
    const emailVal = document.getElementById("sender-email").value.trim();
    const msgVal = document.getElementById("sender-message").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameVal.length < 2) {
      formStatus.textContent = "Please enter your valid name.";
      formStatus.classList.add("error");
      return;
    }
    if (!emailRegex.test(emailVal)) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.classList.add("error");
      return;
    }
    if (msgVal.length < 10) {
      formStatus.textContent = "Please write a brief message (at least 10 characters).";
      formStatus.classList.add("error");
      return;
    }

    const submitBtn = document.getElementById("submit-btn");
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(contactForm)
      });
      const result = await response.json();

      if (result.success) {
        formStatus.textContent = "Thank you! Your message has been sent to Sahil Rohail.";
        formStatus.classList.add("success");
        showToast("Message sent successfully!");
        contactForm.reset();
      } else {
        formStatus.textContent = "Unable to send message right now. Please use WhatsApp or direct email.";
        formStatus.classList.add("error");
      }
    } catch {
      formStatus.textContent = "Network error. Please check your connection or message on WhatsApp.";
      formStatus.classList.add("error");
    } finally {
      submitBtn.textContent = "Send Message";
      submitBtn.disabled = false;
    }
  });

  // Active nav link
  const navAnchors = document.querySelectorAll(".nav-link");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

  // Reveal on scroll
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((s) => revealObserver.observe(s));
});
