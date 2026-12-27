# Khan Saheem — Personal Developer Portfolio

A modern, accessible, SEO-ready, mobile-first personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** across the **SkillMe Web Development Internship** (Weeks 1–4).

- **GitHub Profile:** [https://github.com/khansaheem786](https://github.com/khansaheem786)
- **Live Website URL:** `[Placeholder — replace with your actual GitHub Pages URL after deployment, e.g., https://khansaheem786.github.io/<repository-name>/]`

---

## Portfolio Overview

This portfolio presents the education, technical skills, featured software projects, live open-source GitHub repositories, and contact options of **Khan Saheem**, a Computer Engineering undergraduate (Class of 2027) at Anjuman-I-Islam's Kalsekar Technical Campus in Mumbai, India.

Built entirely with semantic HTML5, modern CSS3, and Vanilla JavaScript (no React, Bootstrap, Tailwind, or external JS libraries), it is designed for responsiveness, accessibility, clean SEO metadata, and static hosting on GitHub Pages.

---

## Technologies Used

- **HTML5**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), accessible form labels, ARIA attributes, and SEO metadata.
- **CSS3**: `:root` light-theme variables, `body.dark` dark-mode overrides, mobile-first media queries (`768px` tablet, `1024px` desktop), Flexbox layouts, `:focus-visible` keyboard outlines, and smooth theme transitions.
- **Vanilla JavaScript (ES6+)**: Fetch API (`async/await`, `try/catch`), DOM manipulation (`createElement`, `textContent`), client-side form validation, `localStorage` persistence, and array methods (`sort()`, `filter()`, `map()`, `forEach()`).

---

## Features Implemented (Week 1 to Week 4)

### Week 1 — Foundation
- Semantic HTML structure with Hero, About Me, Technical Skills, Projects, Contact, and Footer sections.
- CSS custom properties, smooth scrolling, hover transitions, and profile framing.

### Week 2 — Responsive Layout & Dynamic Project Cards
- Mobile-first responsive breakpoints (`375px` mobile, `768px` tablet, `1024px` & `1440px` desktop).
- Accessible mobile hamburger menu toggling `.open`, updating `aria-expanded`, and closing on nav link click or `Escape`.
- Dynamic project rendering (`renderProjects()`) from the `projects` array and interactive category filters (`All`, `HTML/CSS`, `JavaScript`, `AI`, `Backend`).

### Week 3 — GitHub API Integration & Dark Mode
- **Live GitHub Repositories**: Fetches public repositories directly from `https://api.github.com/users/khansaheem786/repos` using `fetch()` and `async/await`, sorted by `updated_at` descending and prioritizing non-forked repositories.
- **Loading & Error Handling**: Displays `"Loading GitHub repositories..."` while fetching, clears it on completion, and renders a friendly error message with a **Retry** button on failure.
- **Language Filter Dropdown**: Dynamically populates unique programming languages from fetched API data and filters cards client-side without additional network calls.
- **Dark & Light Mode**: Navbar theme toggle (`#theme-toggle`) with sun/moon SVG icons, accessible `aria-label`/`aria-pressed`, light mode default in `:root`, dark mode overrides in `body.dark`, and `localStorage` persistence (`"light"` / `"dark"`).

### Week 4 — Contact Form, Accessibility, SEO & Deployment Prep
- **Contact Form Validation**: Client-side Vanilla JavaScript validation for Full Name, Email Address, and Message (`event.preventDefault()`, `.trim()`, email format check, >= 20-character message check, inline errors without resetting invalid submissions, success feedback, and reset only on valid submission).
- **Accessibility Improvements**: Explicit `<label>` associations, `aria-describedby` error linking, `aria-invalid` state updates, `aria-live="polite"` announcements, visible `:focus-visible` keyboard outlines across both light and dark modes, logical `<h1> → <h2> → <h3>` hierarchy, and WCAG AA contrast tokens.
- **SEO Improvements**: Updated `<title>` (`Khan Saheem | Computer Engineer & Aspiring Software Developer`), descriptive `<meta name="description">`, viewport tag, `lang="en"`, and descriptive image `alt` text.

---

## Contact Form Validation Details

- **Full Name**: Trimmed and checked to ensure it is not empty (`"Please enter your name."`).
- **Email Address**: Trimmed and validated against a standard email pattern (`"Please enter a valid email address."`).
- **Message**: Trimmed and checked for a minimum length of 20 characters (`"Message must contain at least 20 characters."`).
- **Accessibility & UX**: Uses `novalidate` on `<form>` so custom accessible errors render inline via `aria-describedby` and `aria-live="polite"`, sets `aria-invalid="true"` on invalid inputs, keeps user input intact on failed validation, and clears/resets the form only after displaying `"Thank you! Your message has been submitted successfully."`. *(Note: This is a frontend-only validation demo; no email backend is connected.)*

---

## Screenshots

> **[Screenshot Placeholder]** Replace the placeholder block below with an actual screenshot once captured (for example, save `images/portfolio-screenshot.png` and update the image path):
>
> ```markdown
> ![Khan Saheem Portfolio Preview](images/portfolio-screenshot.png)
> ```

---

## Installation & Local Preview

1. Download or clone the repository containing the `portfolio/` directory.
2. Start a local static HTTP server inside `portfolio/` (recommended so `fetch()` and relative assets behave identically to GitHub Pages):
   ```bash
   python -m http.server 8000
   ```
   *(Or open `portfolio/index.html` directly in your browser.)*
3. Visit `http://localhost:8000` in your browser.

---

## Deploying to GitHub Pages

1. Ensure `index.html`, `style.css`, `script.js`, and the `images/` folder are in the root directory of your GitHub repository.
2. Push your committed changes to the `main` branch on GitHub.
3. Open your **GitHub Repository → Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes for GitHub Pages to publish, then copy the generated HTTPS URL into the **Live Website URL** placeholder at the top of this README.

---

## Folder Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── images/
│   ├── 1.jpeg
│   └── profile-placeholder.png
└── README.md
```

---

## What I Learned

- Structuring scalable, framework-free web applications by iteratively enhancing HTML5, CSS3, and Vanilla JavaScript across four weekly milestones.
- Designing mobile-first Flexbox layouts and theme token architectures (`:root` + `body.dark`) that maintain contrast and keyboard focus visibility in both light and dark modes.
- Integrating third-party REST APIs safely with `fetch()`, `async/await`, `try/catch`, safe DOM node creation (`textContent`), and resilient loading/error/retry UX.
- Implementing accessible client-side form validation (`aria-describedby`, `aria-invalid`, `aria-live`) and preparing clean, relative-path static sites for SEO, Lighthouse auditing, and GitHub Pages deployment.
