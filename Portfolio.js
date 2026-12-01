/* =========================================================================
   EASY EDIT SECTION (Yahan se apni Images, Bio, Skills, aur Projects badlein)
   ========================================================================= */
const PORTFOLIO_CONFIG = {
  name: "Sahil Rohail",
  email: "sahilrohail40@gmail.com",

  // IMAGES PATH: Agar aap nayi image lagana chahein to us file ko folder mein
  // rakhein aur yahan sirf uska file name likh dein:
  heroImage: "Sahil_ROhail.png",
  aboutImage: "myPhoto.jpeg",

  // Typing animation mein chalne wale titles:
  roles: [
    "Software Engineering Student",
    "Java & OOP Developer",
    "Full-Stack Web Developer",
    "AI Chatbot & Automation Builder"
  ],

  heroBio:
    "Passionate Software Engineering student and Full-Stack & Java Developer crafting responsive web applications, robust object-oriented desktop systems, and intelligent AI automation chatbots.",

  aboutDescription:
    "I am currently pursuing my degree in Software Engineering with hands-on experience in Object-Oriented Programming (Java & C++), modern Frontend Web Development (HTML5, CSS3, JavaScript, ReactJS), and Python. From building desktop GUI portals like a Library Management System to cloning e-commerce interfaces and developing AI chatbots, I enjoy turning complex problems into clean, user-friendly software.",

  // Social Media Links:
  socials: [
    { label: "GitHub", url: "https://github.com/sahilrohail" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sahil-rohail" },
    { label: "X (Twitter)", url: "https://x.com/sahilrohail40" }
  ],

  // Skills Categories:
  skills: [
    {
      title: "Core Languages & OOP",
      description: "Strong foundation in Object-Oriented Programming, data structures, and problem solving.",
      items: ["Java", "C++", "Python", "OOP Concepts"]
    },
    {
      title: "Frontend Web Development",
      description: "Building clean, responsive, and modern user interfaces for all screen sizes.",
      items: ["HTML5", "CSS3", "JavaScript (ES6+)", "ReactJS"]
    },
    {
      title: "Systems, AI & E-Commerce",
      description: "Developing full-stack portals, desktop GUI software, and automated workflows.",
      items: ["Java Swing / GUI", "LMS Portals", "AI Chatbots", "E-Commerce Concepts"]
    }
  ],

  // Projects List (Naya project add karne ke liye ek aur { ... } block copy karein):
  projects: [
    {
      title: "Library Management System (LMS)",
      category: "fullstack",
      status: "Completed",
      description:
        "Full-stack desktop application built with Java and GUI featuring book inventory tracking, student issue/return records, and OOP architecture.",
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
        "Collection of structured console applications implementing algorithms, file handling, and OOP principles in C++ and Java.",
      tech: ["C++", "Java", "Algorithms", "OOP"]
    }
  ]
};

/* =========================================================================
   WEBSITE LOGIC (Is hisse ko chherne ki zaroorat nahi hai)
   ========================================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Set Images & Basic Info
  document.getElementById("nav-avatar").src = PORTFOLIO_CONFIG.heroImage;
  document.getElementById("hero-image").src = PORTFOLIO_CONFIG.heroImage;
  document.getElementById("about-image").src = PORTFOLIO_CONFIG.aboutImage;
  document.getElementById("hero-name").textContent = PORTFOLIO_CONFIG.name;
  document.getElementById("hero-bio").textContent = PORTFOLIO_CONFIG.heroBio;
  document.getElementById("about-description").textContent = PORTFOLIO_CONFIG.aboutDescription;
  document.getElementById("hero-email-text").textContent = PORTFOLIO_CONFIG.email;
  document.getElementById("year").textContent = new Date().getFullYear();

  // 2. Render Social Links
  const socialContainer = document.getElementById("hero-socials");
  PORTFOLIO_CONFIG.socials.forEach((soc) => {
    const a = document.createElement("a");
    a.href = soc.url;
    a.target = "_blank";
    a.className = "social-chip";
    a.textContent = soc.label;
    socialContainer.appendChild(a);
  });

  // 3. Render Skills Cards
  const skillsContainer = document.getElementById("skills-container");
  PORTFOLIO_CONFIG.skills.forEach((skill) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${skill.title}</h3>
      <p>${skill.description}</p>
      <div class="tags">
        ${skill.items.map((item) => `<span class="tag">${item}</span>`).join("")}
      </div>
    `;
    skillsContainer.appendChild(card);
  });

  // 4. Render & Filter Projects
  const projectsContainer = document.getElementById("projects-container");
  function renderProjects(filter = "all") {
    projectsContainer.innerHTML = "";
    const filtered =
      filter === "all"
        ? PORTFOLIO_CONFIG.projects
        : PORTFOLIO_CONFIG.projects.filter((p) => p.category === filter);

    filtered.forEach((proj) => {
      const badge =
        proj.status === "Currently Building"
          ? `<span class="badge-live">⚡ ${proj.status}</span>`
          : "";
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        ${badge}
        <h3>${proj.title}</h3>
        <p>${proj.description}</p>
        <div class="tags">
          ${proj.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      `;
      projectsContainer.appendChild(card);
    });
  }
  renderProjects();

  // Filter Button Clicks
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // 5. Typewriter Role Animation
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typedElement = document.getElementById("typed-role");

  function typeEffect() {
    const currentRole = PORTFOLIO_CONFIG.roles[roleIndex];
    typedElement.textContent = currentRole.substring(0, charIndex);

    if (!isDeleting && charIndex < currentRole.length) {
      charIndex++;
      setTimeout(typeEffect, 80);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(typeEffect, 45);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) roleIndex = (roleIndex + 1) % PORTFOLIO_CONFIG.roles.length;
      setTimeout(typeEffect, isDeleting ? 1200 : 300);
    }
  }
  typeEffect();

  // 6. Dark / Light Theme Toggle
  const themeBtn = document.getElementById("theme-toggle");
  themeBtn.addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.getAttribute("data-theme") === "dark";
    html.setAttribute("data-theme", isDark ? "light" : "dark");
    themeBtn.textContent = isDark ? "🌙" : "☀️";
  });

  // 7. Copy Email Button & Toast
  const toast = document.getElementById("toast");
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
  }

  document.getElementById("copy-email-btn").addEventListener("click", () => {
    navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
    showToast("Email copied: " + PORTFOLIO_CONFIG.email);
  });

  // 8. Mobile Menu & Contact Form
  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("open");
  });

  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Message sent! Sahil will get back to you soon.");
    e.target.reset();
  });
});