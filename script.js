// ==========================================================================
// Khan Saheem — Portfolio Interactive Script (Week 2, Week 3 & Week 4)
// Features:
//   1. Responsive Mobile Hamburger Navigation
//   2. Light / Dark Theme Toggle with localStorage Persistence
//   3. Dynamic Project Card Rendering & Category Filtering
//   4. Live GitHub Repositories Integration (Fetch API + async/await)
//   5. GitHub Repository Language Filter Dropdown
//   6. Accessible Contact Form Validation
// ==========================================================================

const GITHUB_USERNAME = "khansaheem786";
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos`;
const THEME_STORAGE_KEY = "portfolio-theme";

// Static SVG icons for the theme toggle button
const MOON_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
`;

const SUN_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>
`;

// Project data array: add new project objects here to automatically render new cards
const projects = [
  {
    title: "SafeServe",
    description: "AI-powered food safety and hygiene inspection management system.",
    tags: ["HTML/CSS", "JavaScript", "AI"],
    link: "https://github.com/khansaheem786/Safeserve_ai"
  },
  {
    title: "AgentGuard AI",
    description: "AI agent security and evaluation platform.",
    tags: ["JavaScript", "AI"],
    // Placeholder link — replace with actual GitHub repository URL when available
    link: "#placeholder-agentguard-repo"
  },
  {
    title: "AuthFlow",
    description: "Authentication application with JWT authentication and secure API workflows.",
    tags: ["HTML/CSS", "JavaScript", "Backend"],
    // Placeholder link — replace with actual GitHub repository URL when available
    link: "#placeholder-authflow-repo"
  }
];

// Stores fetched repositories in memory so language filtering needs no extra API calls
let fetchedRepos = [];

// ==========================================================================
// 1. Mobile Hamburger Navigation
// ==========================================================================

/**
 * Sets up click and keyboard interactions for the mobile hamburger menu.
 */
function setupMobileMenu() {
  const navToggleBtn = document.querySelector(".nav-toggle-btn");
  const siteNav = document.querySelector(".site-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!navToggleBtn || !siteNav) {
    return;
  }

  // Helper to close the mobile menu cleanly
  const closeMenu = () => {
    siteNav.classList.remove("open");
    navToggleBtn.classList.remove("open");
    navToggleBtn.setAttribute("aria-expanded", "false");
  };

  // Toggle the navigation drawer when the hamburger button is clicked
  navToggleBtn.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggleBtn.classList.toggle("open", isOpen);
    navToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Automatically close the mobile menu when a navigation link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Support closing the menu with the Escape key for keyboard accessibility
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("open")) {
      closeMenu();
      navToggleBtn.focus();
    }
  });
}

// ==========================================================================
// 2. Dark Mode & Light Mode with localStorage Persistence
// ==========================================================================

/**
 * Applies the selected theme ("light" or "dark") to the page and updates button labels.
 * @param {"light" | "dark"} theme - Theme name to apply.
 */
function applyTheme(theme) {
  const isDark = theme === "dark";
  const themeToggleBtn = document.querySelector("#theme-toggle");

  document.body.classList.toggle("dark", isDark);

  if (!themeToggleBtn) {
    return;
  }

  const iconEl = themeToggleBtn.querySelector(".theme-icon");
  const labelEl = themeToggleBtn.querySelector(".theme-label");
  const nextActionLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  if (iconEl) {
    iconEl.innerHTML = isDark ? SUN_ICON_SVG : MOON_ICON_SVG;
  }

  if (labelEl) {
    labelEl.textContent = isDark ? "Light" : "Dark";
  }

  themeToggleBtn.setAttribute("aria-label", nextActionLabel);
  themeToggleBtn.setAttribute("title", nextActionLabel);
  themeToggleBtn.setAttribute("aria-pressed", String(isDark));
}

/**
 * Restores the saved theme from localStorage (defaulting to light mode)
 * and sets up the toggle button listener.
 */
function setupThemeToggle() {
  const themeToggleBtn = document.querySelector("#theme-toggle");
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const initialTheme = savedTheme === "dark" ? "dark" : "light";

  applyTheme(initialTheme);

  if (!themeToggleBtn) {
    return;
  }

  themeToggleBtn.addEventListener("click", () => {
    const isCurrentlyDark = document.body.classList.contains("dark");
    const nextTheme = isCurrentlyDark ? "light" : "dark";

    applyTheme(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  });
}

// ==========================================================================
// 3. Dynamic Project Card Rendering & Category Filtering (Week 2)
// ==========================================================================

/**
 * Builds the HTML markup for a single project card using template literals.
 * @param {Object} project - Project object with title, description, tags, and link.
 * @param {number} index - Zero-based position in the rendered list.
 * @returns {string} HTML string for the project card.
 */
function createProjectCardHTML(project, index) {
  const cardNumber = String(index + 1).padStart(2, "0");
  const primaryCategory = project.tags[project.tags.length - 1] || "Project";

  // Generate technology tag list items
  const tagsHTML = project.tags
    .map((tag) => `<li class="tech-tag">${tag}</li>`)
    .join("");

  // Detect whether the repository URL is live or still a placeholder
  const isExternalLink =
    typeof project.link === "string" &&
    (project.link.startsWith("https://") || project.link.startsWith("http://"));

  const linkHref = project.link || "#placeholder-repo";
  const linkAttributes = isExternalLink
    ? `href="${linkHref}" target="_blank" rel="noopener noreferrer" class="btn btn-github"`
    : `href="${linkHref}" class="btn btn-github btn-placeholder" title="Placeholder link — replace with ${project.title} GitHub repository URL"`;

  const linkLabel = isExternalLink ? "View on GitHub" : "GitHub (Placeholder URL)";
  const linkArrow = isExternalLink ? "&nearr;" : "&rarr;";

  return `
    <article class="project-card">
      <div class="project-card-body">
        <div class="project-top-row">
          <span class="project-index">${cardNumber}</span>
          <span class="project-badge">${primaryCategory}</span>
        </div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
      </div>
      <div class="project-card-footer">
        <ul class="tech-tags" aria-label="Technologies used in ${project.title}">
          ${tagsHTML}
        </ul>
        <a ${linkAttributes}>
          ${linkLabel}
          <span class="btn-arrow" aria-hidden="true">${linkArrow}</span>
        </a>
      </div>
    </article>
  `;
}

/**
 * Clears the project container and renders project cards dynamically.
 * Defaults to the full projects array when called with no arguments.
 * @param {Array<Object>} projectList - Array of project objects to display.
 */
function renderProjects(projectList = projects) {
  const projectsContainer = document.querySelector("#projects-container");

  if (!projectsContainer) {
    return;
  }

  // Always clear existing content before rendering
  projectsContainer.innerHTML = "";

  if (projectList.length === 0) {
    projectsContainer.innerHTML = `
      <p class="projects-empty">No projects found for this category yet.</p>
    `;
    return;
  }

  const cardsMarkup = projectList
    .map((project, index) => createProjectCardHTML(project, index))
    .join("");

  projectsContainer.innerHTML = cardsMarkup;
}

/**
 * Filters the projects array by tag and highlights the active filter button.
 */
function setupProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (filterButtons.length === 0) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      // Update active visual highlight and accessible pressed state
      filterButtons.forEach((btn) => {
        const isCurrent = btn === button;
        btn.classList.toggle("active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });

      // Filter projects using Array.prototype.filter()
      const filteredProjects =
        selectedCategory === "All"
          ? projects
          : projects.filter((project) => project.tags.includes(selectedCategory));

      renderProjects(filteredProjects);
    });
  });
}

// ==========================================================================
// 4. GitHub API Integration, Safe DOM Rendering & Language Filter (Week 3)
// ==========================================================================

/**
 * Formats an ISO timestamp from GitHub into a readable date string.
 * @param {string} isoDate - Date string from repo.updated_at.
 * @returns {string} Formatted date label.
 */
function formatUpdatedDate(isoDate) {
  if (!isoDate) {
    return "Updated recently";
  }

  const parsedDate = new Date(isoDate);
  if (Number.isNaN(parsedDate.getTime())) {
    return "Updated recently";
  }

  const formatted = parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });

  return `Updated ${formatted}`;
}

/**
 * Safely creates a repository card DOM element using textContent (no raw HTML injection).
 * @param {Object} repo - Repository object returned by the GitHub REST API.
 * @returns {HTMLElement} Article element representing the repository card.
 */
function createRepoCardElement(repo) {
  const card = document.createElement("article");
  card.className = "repo-card";

  // Top section: language badge, star count, name, description
  const body = document.createElement("div");
  body.className = "repo-card-body";

  const topRow = document.createElement("div");
  topRow.className = "repo-top-row";

  const languageBadge = document.createElement("span");
  languageBadge.className = "repo-language-badge";
  languageBadge.textContent = repo.language || "Not specified.";

  const starsEl = document.createElement("span");
  starsEl.className = "repo-stars";
  const starCount = typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0;
  starsEl.textContent = `\u2605 ${starCount}`;
  starsEl.setAttribute("aria-label", `${starCount} GitHub stars`);

  topRow.append(languageBadge, starsEl);

  const title = document.createElement("h3");
  title.className = "repo-title";
  title.textContent = repo.name || "Untitled Repository";

  const description = document.createElement("p");
  description.className = "repo-description";
  description.textContent = repo.description || "No description available yet.";

  body.append(topRow, title, description);

  // Footer section: last updated date and external GitHub link
  const footer = document.createElement("div");
  footer.className = "repo-card-footer";

  const metaRow = document.createElement("div");
  metaRow.className = "repo-meta-row";

  const updatedEl = document.createElement("span");
  updatedEl.className = "repo-updated";
  updatedEl.textContent = formatUpdatedDate(repo.updated_at);
  metaRow.appendChild(updatedEl);

  const repoLink = document.createElement("a");
  const safeUrl =
    typeof repo.html_url === "string" &&
    (repo.html_url.startsWith("https://") || repo.html_url.startsWith("http://"))
      ? repo.html_url
      : `https://github.com/${GITHUB_USERNAME}`;

  repoLink.href = safeUrl;
  repoLink.target = "_blank";
  repoLink.rel = "noopener noreferrer";
  repoLink.className = "btn btn-github";
  repoLink.textContent = "View Repository ";

  const arrowSpan = document.createElement("span");
  arrowSpan.className = "btn-arrow";
  arrowSpan.setAttribute("aria-hidden", "true");
  arrowSpan.textContent = "\u2197";
  repoLink.appendChild(arrowSpan);

  footer.append(metaRow, repoLink);
  card.append(body, footer);

  return card;
}

/**
 * Renders an array of GitHub repository objects into #repos-container.
 * @param {Array<Object>} repoList - Repositories to display.
 */
function renderRepoCards(repoList) {
  const reposContainer = document.querySelector("#repos-container");
  const reposCountEl = document.querySelector("#repos-count");

  if (!reposContainer) {
    return;
  }

  reposContainer.replaceChildren();

  if (reposCountEl) {
    reposCountEl.textContent =
      repoList.length === 1
        ? "Showing 1 repository"
        : `Showing ${repoList.length} repositories`;
  }

  if (repoList.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "projects-empty";
    emptyMsg.textContent = "No repositories match the selected language.";
    reposContainer.appendChild(emptyMsg);
    return;
  }

  const fragment = document.createDocumentFragment();
  repoList.forEach((repo) => {
    fragment.appendChild(createRepoCardElement(repo));
  });

  reposContainer.appendChild(fragment);
}

/**
 * Populates the language filter dropdown using unique languages from fetched repositories.
 * @param {Array<Object>} repos - Prepared list of fetched repositories.
 */
function populateLanguageFilter(repos) {
  const languageSelect = document.querySelector("#repo-language-filter");

  if (!languageSelect) {
    return;
  }

  // Extract unique language labels from real GitHub API data
  const uniqueLanguages = Array.from(
    new Set(repos.map((repo) => repo.language || "Not specified."))
  ).sort((a, b) => a.localeCompare(b));

  languageSelect.replaceChildren();

  const allOption = document.createElement("option");
  allOption.value = "All";
  allOption.textContent = "All Languages";
  languageSelect.appendChild(allOption);

  uniqueLanguages.forEach((language) => {
    const option = document.createElement("option");
    option.value = language;
    option.textContent = language;
    languageSelect.appendChild(option);
  });
}

/**
 * Shows the loading message inside #repos-status.
 */
function showReposLoading() {
  const reposStatus = document.querySelector("#repos-status");
  const reposContainer = document.querySelector("#repos-container");
  const reposCountEl = document.querySelector("#repos-count");

  if (reposContainer) {
    reposContainer.replaceChildren();
  }

  if (reposCountEl) {
    reposCountEl.textContent = "";
  }

  if (!reposStatus) {
    return;
  }

  const loadingBox = document.createElement("p");
  loadingBox.className = "repos-loading";
  loadingBox.textContent = "Loading GitHub repositories...";
  reposStatus.replaceChildren(loadingBox);
}

/**
 * Shows a friendly error message and a Retry button inside #repos-status.
 */
function showReposError() {
  const reposStatus = document.querySelector("#repos-status");
  const reposContainer = document.querySelector("#repos-container");

  if (reposContainer) {
    reposContainer.replaceChildren();
  }

  if (!reposStatus) {
    return;
  }

  const errorBox = document.createElement("div");
  errorBox.className = "repos-error";

  const errorMessage = document.createElement("p");
  errorMessage.className = "repos-error-text";
  errorMessage.textContent = "Unable to load GitHub repositories right now. Please try again.";

  const retryButton = document.createElement("button");
  retryButton.type = "button";
  retryButton.className = "btn btn-primary";
  retryButton.textContent = "Retry";
  retryButton.addEventListener("click", () => {
    loadRepos();
  });

  errorBox.append(errorMessage, retryButton);
  reposStatus.replaceChildren(errorBox);
}

/**
 * Fetches public repositories from the GitHub REST API, sorts by latest update,
 * avoids forks when at least 5 non-fork repositories exist, and renders them.
 */
async function loadRepos() {
  const reposStatus = document.querySelector("#repos-status");

  showReposLoading();

  try {
    const response = await fetch(GITHUB_REPOS_URL);

    if (!response.ok) {
      throw new Error(`GitHub API request failed with status ${response.status}`);
    }

    const reposData = await response.json();

    // Sort repositories by updated_at descending (most recently updated first)
    const sortedRepos = [...reposData].sort(
      (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
    );

    // Prefer non-forked repositories when at least 5 are available
    const nonForkedRepos = sortedRepos.filter((repo) => !repo.fork);
    fetchedRepos = nonForkedRepos.length >= 5 ? nonForkedRepos : sortedRepos;

    // Remove loading state before rendering repository cards
    if (reposStatus) {
      reposStatus.replaceChildren();
    }

    populateLanguageFilter(fetchedRepos);
    renderRepoCards(fetchedRepos);
  } catch (error) {
    console.error("Error loading GitHub repositories:", error);
    showReposError();
  }
}

/**
 * Filters already-fetched GitHub repositories when the language dropdown changes.
 */
function setupRepoLanguageFilter() {
  const languageSelect = document.querySelector("#repo-language-filter");

  if (!languageSelect) {
    return;
  }

  languageSelect.addEventListener("change", () => {
    const selectedLanguage = languageSelect.value;
    const filteredRepos =
      selectedLanguage === "All"
        ? fetchedRepos
        : fetchedRepos.filter(
            (repo) => (repo.language || "Not specified.") === selectedLanguage
          );

    renderRepoCards(filteredRepos);
  });
}

// ==========================================================================
// 5. Accessible Contact Form Validation (Week 4)
// ==========================================================================

/**
 * Validates an email address format.
 * @param {string} email - Trimmed email string.
 * @returns {boolean} True when format is valid.
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/**
 * Updates inline error text and aria-invalid state for a form field.
 * @param {HTMLElement} inputEl - Input or textarea element.
 * @param {HTMLElement} errorEl - Error paragraph linked by aria-describedby.
 * @param {string} message - Error text (empty string clears the error).
 */
function setFieldValidationState(inputEl, errorEl, message) {
  const hasError = message.length > 0;
  inputEl.setAttribute("aria-invalid", String(hasError));
  if (errorEl) {
    errorEl.textContent = message;
  }
}

/**
 * Attaches client-side validation and accessible feedback to #contact-form.
 */
function setupContactForm() {
  const contactForm = document.querySelector("#contact-form");
  const nameInput = document.querySelector("#contact-name");
  const emailInput = document.querySelector("#contact-email");
  const messageInput = document.querySelector("#contact-message");
  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const messageError = document.querySelector("#message-error");
  const formSuccess = document.querySelector("#form-success");

  if (!contactForm || !nameInput || !emailInput || !messageInput) {
    return;
  }

  const validateName = () => {
    const value = nameInput.value.trim();
    const error = value === "" ? "Please enter your name." : "";
    setFieldValidationState(nameInput, nameError, error);
    return error === "";
  };

  const validateEmail = () => {
    const value = emailInput.value.trim();
    const error = !isValidEmail(value) ? "Please enter a valid email address." : "";
    setFieldValidationState(emailInput, emailError, error);
    return error === "";
  };

  const validateMessage = () => {
    const value = messageInput.value.trim();
    const error =
      value.length < 20 ? "Message must contain at least 20 characters." : "";
    setFieldValidationState(messageInput, messageError, error);
    return error === "";
  };

  // Clear inline errors interactively once the user fixes an invalid field
  nameInput.addEventListener("input", () => {
    if (nameInput.getAttribute("aria-invalid") === "true") {
      validateName();
    }
  });

  emailInput.addEventListener("input", () => {
    if (emailInput.getAttribute("aria-invalid") === "true") {
      validateEmail();
    }
  });

  messageInput.addEventListener("input", () => {
    if (messageInput.getAttribute("aria-invalid") === "true") {
      validateMessage();
    }
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (formSuccess) {
      formSuccess.textContent = "";
    }

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    // Do not reset the form when validation fails; move focus to first invalid field
    if (!isNameValid || !isEmailValid || !isMessageValid) {
      if (!isNameValid) {
        nameInput.focus();
      } else if (!isEmailValid) {
        emailInput.focus();
      } else {
        messageInput.focus();
      }
      return;
    }

    // Reset the form only after all fields pass validation
    contactForm.reset();
    setFieldValidationState(nameInput, nameError, "");
    setFieldValidationState(emailInput, emailError, "");
    setFieldValidationState(messageInput, messageError, "");

    if (formSuccess) {
      formSuccess.textContent = "Thank you! Your message has been submitted successfully.";
    }
  });
}

// ==========================================================================
// Initialize Portfolio Interactivity
// ==========================================================================
setupThemeToggle();
setupMobileMenu();
renderProjects();
setupProjectFilters();
setupRepoLanguageFilter();
setupContactForm();
loadRepos();
