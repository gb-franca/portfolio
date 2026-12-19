let currentLang = "pt";
let currentTheme = document.documentElement.dataset.theme || "dark";

const THEME_STORAGE_KEY = "portfolio-theme";

const TECH_ICONS = {
    HTML5: "devicon-html5-plain colored",
    CSS3: "devicon-css3-plain colored",
    JavaScript: "devicon-javascript-plain colored",
    PHP: "devicon-php-plain colored",
    Laravel: "devicon-laravel-original colored",
    MySQL: "devicon-mysql-plain colored",
    PostgreSQL: "devicon-postgresql-plain colored",
    WordPress: "devicon-wordpress-plain",
    Figma: "devicon-figma-plain colored",
    Git: "devicon-git-plain colored",
    "Linux/Ubuntu": "devicon-ubuntu-plain colored"
};

const TECH_FALLBACKS = {
    MVC: "{ }",
    Scrum: "↻",
    Elementor: "E",
    "UI Design": "UI",
    "UX Design": "UX",
    Prototyping: "◇"
};

function renderTechIcon(technology) {
    const iconClass = TECH_ICONS[technology];

    return iconClass
        ? `<i class="${iconClass}" aria-hidden="true"></i>`
        : `<span class="tech-fallback" aria-hidden="true">${TECH_FALLBACKS[technology] || "•"}</span>`;
}

const spotlight = document.getElementById("spotlight");
const expList = document.getElementById("exp-list");
const projectsGrid = document.getElementById("projects-grid");
const stackGrid = document.getElementById("stack-grid");
const linkedinLink = document.getElementById("linkedin-link");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const themeToggleText = document.getElementById("theme-toggle-text");
const themeIconSun = document.getElementById("theme-icon-sun");
const themeIconMoon = document.getElementById("theme-icon-moon");
const languageToggleBtn = document.getElementById("language-toggle-btn");
const languageToggleText = document.getElementById("language-toggle-text");

if (linkedinLink) linkedinLink.href = CONFIG.linkedin;

function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = currentTheme;
    updateControlLabels();

    try {
        localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
    } catch (error) {
        // A troca de tema continua funcionando mesmo sem armazenamento local.
    }
}

function toggleTheme() {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
}

function toggleLanguage() {
    currentLang = currentLang === "pt" ? "en" : "pt";
    applyI18n();
}

function updateControlLabels() {
    const messages = I18N[currentLang];
    const themeLabel = currentTheme === "dark" ? messages.theme_light : messages.theme_dark;

    themeToggleText.textContent = themeLabel;
    themeToggleBtn.setAttribute("aria-label", themeLabel);
    themeIconSun.hidden = currentTheme !== "dark";
    themeIconMoon.hidden = currentTheme !== "light";

    languageToggleText.textContent = messages.language_action;
    languageToggleBtn.setAttribute("aria-label", messages.language_action);
}

themeToggleBtn.addEventListener("click", toggleTheme);
languageToggleBtn.addEventListener("click", toggleLanguage);

// Efeito Spotlight seguindo o mouse
window.addEventListener("mousemove", (e) => {
    spotlight.style.setProperty("--x", `${e.clientX}px`);
    spotlight.style.setProperty("--y", `${e.clientY}px`);
});

// Aplicar traduções (PT / EN)
function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (I18N[currentLang][key]) {
            el.textContent = I18N[currentLang][key];
        }
    });
    document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";
    updateControlLabels();
    renderExperiences();
    renderProjects();
    renderStack();
}

// Renderizar Experiências
function renderExperiences() {
    expList.innerHTML = EXPERIENCES.map((exp) => `
    <article class="exp-item">
      <div class="exp-date">${exp.date}</div>
      <div>
        <div class="exp-role">${exp.role[currentLang]}</div>
        <div class="exp-org">${exp.org}</div>
        <p class="exp-desc">${exp.desc[currentLang]}</p>
        <div class="exp-technologies" aria-label="${I18N[currentLang].technologies_label}">
          ${(exp.technologies || []).map((technology) => {
            return `
              <span class="exp-tech-chip">
                ${renderTechIcon(technology)}
                <span>${technology}</span>
              </span>
            `;
          }).join("")}
        </div>
      </div>
    </article>
  `).join("");
}

// Renderizar Projetos
function renderProjects() {
    projectsGrid.innerHTML = PROJECTS.map((proj) => `
    <article class="card project-card" data-id="${proj.id}">
      <div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.desc[currentLang]}</p>
      </div>
      <div class="project-tags">${proj.tags.join(" · ")}</div>
    </article>
  `).join("");

    document.querySelectorAll(".project-card").forEach((card) => {
        card.addEventListener("click", () => openProjectModal(card.dataset.id));
    });
}

// Renderizar Stack com Logos
function renderStack() {
    stackGrid.innerHTML = STACK.map((group) => `
    <div class="card">
      <div class="stack-category">${group.category[currentLang]}</div>
      <div class="tech-list">
        ${group.items.map((tech) => `
          <div class="tech-chip">
            ${renderTechIcon(tech.name)}
            <span>${tech.name}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

// Copiar E-mail
const copyBtn = document.getElementById("copy-email-btn");
const copyText = document.getElementById("copy-email-text");
function copyEmail() {
    navigator.clipboard.writeText(CONFIG.email).then(() => {
        copyText.textContent = I18N[currentLang].copied;
        setTimeout(() => {
            copyText.textContent = I18N[currentLang].copy_email;
        }, 2000);
    });
}
copyBtn.addEventListener("click", copyEmail);

// Modal de Projeto
const projectModal = document.getElementById("project-modal");

function updateProjectLink(elementId, url) {
    const link = document.getElementById(elementId);
    const hasUrl = typeof url === "string" && url.trim() !== "";

    link.hidden = !hasUrl;

    if (hasUrl) {
        link.href = url;
    } else {
        link.removeAttribute("href");
    }
}

function openProjectModal(id) {
    const proj = PROJECTS.find((p) => p.id === id);
    if (!proj) return;

    document.getElementById("modal-title").textContent = proj.title;
    document.getElementById("modal-tags").textContent = proj.tags.join(" · ");
    document.getElementById("modal-problem").textContent = proj.problem[currentLang];
    document.getElementById("modal-solution").textContent = proj.solution[currentLang];
    updateProjectLink("modal-website", proj.website);
    updateProjectLink("modal-github", proj.github);

    document.getElementById("modal-diagram").innerHTML = proj.arch
        .map((node, i) => `
      <span class="arch-node">${node}</span>
      ${i < proj.arch.length - 1 ? '<span class="arch-arrow">→</span>' : ""}
    `).join("");

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
}

document.getElementById("close-project-modal").addEventListener("click", closeProjectModal);
projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
});

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeProjectModal();
    }
});

// Scrollspy da Navegação
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            navLinks.forEach((link) => {
                link.classList.toggle("active", link.dataset.section === entry.target.id);
            });
        }
    });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((sec) => observer.observe(sec));

// Inicialização
applyTheme(currentTheme);
applyI18n();
