# Khan Saheem — Personal Developer Portfolio

A modern, accessible, SEO-friendly, and mobile-first personal portfolio website built as part of the **SkillMe Web Development Internship** (Weeks 1–4). It showcases my academic background, technical skills, featured software projects, live public GitHub repositories, and an accessible contact experience.

- **Live Website:** [https://khansaheem786.github.io/new_Portfolio/](https://khansaheem786.github.io/new_Portfolio/)
- **GitHub Repository:** [https://github.com/khansaheem786/new_Portfolio](https://github.com/khansaheem786/new_Portfolio)
- **GitHub Profile:** [https://github.com/khansaheem786](https://github.com/khansaheem786)

---

## Technologies Used

- **HTML5** — Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), accessible form controls, ARIA attributes, and SEO metadata.
- **CSS3** — `:root` light-theme CSS variables, `body.dark` dark-mode overrides, mobile-first responsive media queries (`768px` tablet, `1024px` desktop), Flexbox layouts, smooth scrolling, and `:focus-visible` outlines.
- **Vanilla JavaScript (ES6+)** — DOM manipulation (`createElement`, `textContent`), `fetch()` with `async/await` and `try/catch`, `localStorage` persistence, client-side form validation, and array methods (`sort()`, `filter()`, `map()`, `forEach()`).
- **GitHub REST API** — Live retrieval of public repository metadata from `https://api.github.com/users/khansaheem786/repos`.

---

## Features

- **Responsive Personal Portfolio**: Mobile-first Flexbox design adapting across mobile (`375px`), tablet (`768px`), and desktop (`1024px` and `1440px`) viewports without horizontal scrolling.
- **About & Skills Sections**: Academic profile (Bachelor of Engineering in Computer Engineering, Class of 2027, Anjuman-I-Islam's Kalsekar Technical Campus, Mumbai) and technical skills grid.
- **Projects Showcase**: Dynamic project cards rendered from a JavaScript `projects` array with interactive category filter buttons (`All`, `HTML/CSS`, `JavaScript`, `AI`, `Backend`).
- **Dynamic GitHub Repositories**: Asynchronous `loadRepos()` integration with the GitHub REST API displaying repository name, description, primary language, star count, last updated date, and external link—including loading and error/retry states.
- **Repository Language Filters**: Dropdown populated dynamically from unique languages returned by the GitHub API, filtering displayed repository cards client-side without extra requests.
- **Dark / Light Theme Toggle**: Navbar toggle button (`#theme-toggle`) switching `:root` light theme and `body.dark` dark mode seamlessly across all sections.
- **Persistent Theme Preference**: Saves `"light"` or `"dark"` in `localStorage` (`localStorage.setItem` / `localStorage.getItem`) so theme choice survives page reloads.
- **Mobile Navigation Menu**: Accessible hamburger toggle button managing the `.open` class, `aria-expanded` state, link-click auto-close, and `Escape` key dismissal.
- **Contact Form with JavaScript Validation**: Client-side validation for Full Name, Email Address, and Message (`>= 20` characters) using `event.preventDefault()` and `.trim()`. *(Note: This contact form is currently a frontend validation demo without backend/email integration and does not send emails.)*
- **Accessible Form Errors & Success Messages**: Inline field errors linked via `aria-describedby`, `aria-invalid` state toggling, and `aria-live="polite"` announcements without resetting invalid inputs.
- **SEO Optimization**: Descriptive `<title>`, `<meta name="description">`, `<html lang="en">`, viewport meta tag, logical heading hierarchy, and meaningful image `alt` text.

---

## Accessibility Improvements

- Explicit `<label for="...">` associations on every form input, textarea, and filter select control.
- Inline error announcements using `aria-describedby`, `aria-invalid`, and `aria-live="polite"` (`role="status"` for form success and repository loading status).
- Full keyboard navigation (`Tab`, `Shift + Tab`, `Enter`, `Space`, and `Escape` for the mobile drawer) with visible `:focus-visible` focus rings across both light and dark modes.
- Verified WCAG AA colour contrast across light (`:root`) and dark (`body.dark`) themes, logical `<h1> → <h2> → <h3>` heading structure, and descriptive `alt` text on images.

---

## SEO Improvements

- Meaningful page `<title>`: `Khan Saheem | Computer Engineer & Aspiring Software Developer`.
- Concise `<meta name="description">` summarizing portfolio skills, projects, and repositories.
- Proper `<html lang="en">` and responsive `<meta name="viewport" content="width=device-width, initial-scale=1.0">` tags.
- Single `<h1>` landmark, clean semantic HTML5 sections, and descriptive `alt` attributes.

---

## Lighthouse Audit Results

Measured via a **mobile Lighthouse Incognito audit** on the deployed GitHub Pages site (`https://khansaheem786.github.io/new_Portfolio/`). *(Scores reflect that specific mobile Incognito audit run and may vary slightly between runs due to network or GitHub API timing.)*

| Category | Score |
| --- | --- |
| **Performance** | **96** |
| **Accessibility** | **100** |
| **Best Practices** | **96** |
| **SEO** | **100** |

---

## Week 1–4 Learning Outcomes

- **Week 1 (HTML5 & CSS3 Foundations)**: Built a semantic single-page developer portfolio with CSS variables, Flexbox layouts, dark/navy visual styling, and clean typography.
- **Week 2 (Responsive Design & DOM Interactivity)**: Refactored CSS to mobile-first breakpoints (`768px`, `1024px`), built a keyboard-accessible JavaScript mobile menu, and rendered filterable project cards dynamically from a JavaScript data array.
- **Week 3 (REST API Integration & Theme Persistence)**: Integrated the public GitHub REST API with `fetch()`, `async/await`, `try/catch`, loading/error/retry UI, safe DOM creation (`textContent`), language filtering, and `localStorage`-persisted Dark/Light mode.
- **Week 4 (Forms, Accessibility, SEO & Deployment)**: Implemented accessible client-side contact form validation, audited WCAG contrast and keyboard ergonomics, refined SEO metadata, and deployed the project live on GitHub Pages.

---

## Installation & Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/khansaheem786/new_Portfolio.git
   ```
2. Navigate into the project directory:
   ```bash
   cd new_Portfolio
   ```
3. Start a local static HTTP server (recommended so `fetch()` and relative paths match production):
   ```bash
   python -m http.server 8000
   ```
   *(Alternatively, open `index.html` directly in a modern browser.)*
4. Visit `http://localhost:8000` in your browser.

---

## GitHub Pages Deployment Instructions

1. Ensure `index.html`, `style.css`, `script.js`, and the `images/` directory reside at the root of the repository.
2. Push your committed changes to the `main` branch on GitHub.
3. Go to **GitHub Repository → Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Access the published site at `https://khansaheem786.github.io/new_Portfolio/`.

---

## Screenshots

Live captures from [https://khansaheem786.github.io/new_Portfolio/](https://khansaheem786.github.io/new_Portfolio/) (also catalogued in [screenshots/README.md](screenshots/README.md)):

### Homepage Desktop (`1440 × 1000`)
![Homepage Desktop](screenshots/homepage-desktop.png)

### About & Technical Skills (`1440 × 1000`)
![About and Skills](screenshots/about-skills.png)

### Projects Showcase (`1440 × 1000`)
![Projects Section](screenshots/projects-section.png)

### GitHub Repositories & Language Filter (`1440 × 1000`)
![GitHub Repositories](screenshots/github-repositories.png)

### Contact Form (`1440 × 1000`)
![Contact Form](screenshots/contact-form.png)

### Mobile Responsive Layout (`375 × 812`)
![Mobile Layout](screenshots/mobile-layout.png)

---

## Folder Structure

```text
new_Portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
├── images/
│   ├── 1.jpeg
│   └── profile-placeholder.png
└── screenshots/
    └── README.md
```
