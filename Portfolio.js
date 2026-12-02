/* =========================================================================
   1. PORTFOLIO CONFIGURATION (Update your images, bio, skills & projects here)
   ========================================================================= */
const PORTFOLIO_CONFIG = {
  name: "Sahil Rohail",
  email: "sahilrohail40@gmail.com",

  // Image filenames (Must match exact file names in your project folder)
  heroImage: "Sahil_ROhail.png",
  aboutImage: "myPhoto.jpeg",

  // Rotating titles displayed in the hero typewriter animation
  roles: [
    "Software Engineering Student",
    "Java & OOP Developer",
    "Full-Stack Web Developer",
    "AI Chatbot & Automation Builder"
  ],

  heroBio:
    "Passionate Software Engineering student and Full-Stack & Java Developer crafting responsive web applications, robust object-oriented desktop systems, and intelligent AI automation chatbots.",

  aboutDescription:
    "I am currently pursuing my BS in Software Engineering at the University of Sindh with hands-on experience in Object-Oriented Programming (Java & C++), modern Frontend Web Development (HTML5, CSS3, JavaScript, ReactJS), and Python. From building desktop GUI portals like a Library Management System to cloning e-commerce interfaces and developing AI chatbots, I enjoy turning complex problems into clean, user-friendly software.",

  // Social media profiles
  socials: [
    { label: "GitHub", url: "https://github.com/sahilrohail" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sahil-rohail" },
    { label: "X (Twitter)", url: "https://x.com/sahilrohail40" }
  ],

  // Technical skill categories
  skills: [
    {
      title: "Core Languages & OOP",
      description: "Strong foundation in Object-Oriented Programming, data structures, and algorithmic problem solving.",
      items: ["Java", "C++", "Python", "OOP Concepts"]
    },
    {
      title: "Frontend Web Development",
      description: "Building clean, responsive, and accessible user interfaces across all screen sizes.",
      items: ["HTML5", "CSS3", "JavaScript (ES6+)", "ReactJS"]
    },
    {
      title: "Systems, AI & E-Commerce",
      description: "Developing full-stack portals, desktop GUI software, and automated AI workflows.",
      items: ["Java Swing / GUI", "LMS Portals", "AI Chatbots", "E-Commerce Concepts"]
    }
  ],

  // Featured projects list (Duplicate a block to add a new project)
  projects: [
    {
      title: "Library Management System (LMS)",
      category: "fullstack",
      status: "Completed",
      description:
        "Full-stack desktop application built with Java and GUI featuring book inventory tracking, student issue/return records, and clean OOP architecture.",
      tech: ["Java", "OOP", "Java GUI", "Database"]
    },
    {
      title: "Amazon E-Commerce Clone",
      category: "frontend",
      status: "Completed",
      description:
        "Pixel-accurate, responsive frontend clone of Amazon's storefront featuring navigation bars, product grids, and deal cards.",
      tech: ["HTML5", "CSS3", "Responsive Design"]
    },
    {
      title: "AI Automation Chatbot",
      category: "ai",
      status: "Currently Building",
      description:
        "Intelligent conversational assistant designed to automate user queries and streamline repetitive workflows.",
      tech: ["Python", "AI Automation", "JavaScript"]
    },
    {
      title: "C++ & Java Core Program Suite",
      category: "ai",
      status: "Completed",
      description:
        "Collection of structured console applications implementing core algorithms, file handling, and OOP principles in C++ and Java.",
      tech: ["C++", "Java", "Algorithms", "OOP"]
    }
  ]
};

/* =========================================================================
   2. CORE APPLICATION LOGIC
   ========================================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Populate Profile Images & Text Content
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  document.getElementById("nav-avatar").src = PORTFOLIO_CONFIG.heroImage;
  document.getElementById("hero-image").src = PORTFOLIO_CONFIG.heroImage;
  document.getElementById("about-image").src = PORTFOLIO_CONFIG.aboutImage;

  setText("hero-name", PORTFOLIO_CONFIG.name);
  setText("hero-bio", PORTFOLIO_CONFIG.heroBio);
  setText("about-description", PORTFOLIO_CONFIG.aboutDescription);
  setText("hero-email-text", PORTFOLIO_CONFIG.email);
  setText("year", new Date().getFullYear());

  // 2. Render Social Links
  const socialContainer = document.getElementById("hero-socials");
  PORTFOLIO_CONFIG.socials.forEach((soc) => {
    const link = document.createElement("a");
    link.href = soc.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "social-chip";
    link.textContent = soc.label;
    socialContainer.appendChild(link);
  });

  // 3. Render Skill Cards
  const skillsContainer = document.getElementById("skills-container");
  PORTFOLIO_CONFIG.skills.forEach((skill) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <h3>${skill.title}</h3>
        <p>${skill.description}</p>
      </div>
      <div class="tags">
        ${skill.items.map((item) => `<span class="tag">${item}</span>`).join("")}
      </div>
    `;
    skillsContainer.appendChild(card);
  });

  // 4. Render & Filter Project Cards
  const projectsContainer = document.getElementById("projects-container");

  function renderProjects(filter = "all") {
    projectsContainer.innerHTML = "";
    const filteredProjects =
      filter === "all"
        ? PORTFOLIO_CONFIG.projects
        : PORTFOLIO_CONFIG.projects.filter((project) => project.category === filter);

    filteredProjects.forEach((proj) => {
      const statusBadge =
        proj.status === "Currently Building"
          ? `<span class="badge-live">⚡ ${proj.status}</span>`
          : "";

      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div>
          ${statusBadge}
          <h3>${proj.title}</h3>
          <p>${proj.description}</p>
        </div>
        <div class="tags">
          ${proj.tech.map((techItem) => `<span class="tag">${techItem}</span>`).join("")}
        </div>
      `;
      projectsContainer.appendChild(card);
    });
  }
  renderProjects();

  // Handle Category Filter Buttons
  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });

  // 5. Typewriter Role Animation
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typedElement = document.getElementById("typed-role");

  function runTypewriter() {
    const currentRole = PORTFOLIO_CONFIG.roles[roleIndex];
    typedElement.textContent = currentRole.substring(0, charIndex);

    if (!isDeleting && charIndex < currentRole.length) {
      charIndex++;
      setTimeout(runTypewriter, 80);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(runTypewriter, 45);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) {
        roleIndex = (roleIndex + 1) % PORTFOLIO_CONFIG.roles.length;
      }
      setTimeout(runTypewriter, isDeleting ? 1200 : 300);
    }
  }
  runTypewriter();

  // 6. Dark / Light Theme Toggle (With LocalStorage Persistence)
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");

  // Load saved theme if available
  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  htmlEl.setAttribute("data-theme", savedTheme);
  themeBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

  themeBtn.addEventListener("click", () => {
    const isDark = htmlEl.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    themeBtn.textContent = nextTheme === "dark" ? "☀️" : "🌙";
  });

  // 7. Toast Notification & Clipboard Copy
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
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      showToast("Email copied: " + PORTFOLIO_CONFIG.email);
    } catch {
      showToast("Email: " + PORTFOLIO_CONFIG.email);
    }
  });

  // 8. Mobile Navigation Menu
  const navLinks = document.getElementById("nav-links");
  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Auto-close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

// 9. Contact Form Submission (Sends directly to Gmail via Web3Forms)
  document.getElementById("contact-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById("submit-btn");
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const result = await response.json();

      if (result.success) {
        showToast("Message sent! Sahil will reply soon.");
        e.target.reset();
      } else {
        showToast("Something went wrong. Please email directly.");
      }
    } catch {
      showToast("Network error. Please try again.");
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
});