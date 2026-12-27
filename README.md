# Benhur L. Cariaga — Developer Portfolio

[![Deploy to GitHub Pages](https://github.com/bencariaga/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/bencariaga/portfolio/actions/workflows/deploy.yml)
[![Live Site](https://img.shields.io/badge/Live%20Site-bencariaga.github.io%2Fportfolio-blue.svg)](https://bencariaga.github.io/portfolio/)

Personal portfolio website for **Benhur L. Cariaga**, a Junior Full-Stack Web Developer based in General Santos City, Philippines. The portfolio highlights practical experience building database-driven web applications with PHP, Laravel, PostgreSQL, MySQL, and the TALL stack.

---

## 🌟 Core Focus & Professional Identity

- **Role:** Junior Full-Stack Web Developer
- **Primary Stack:** PHP | Laravel | Livewire (TALL Stack) | PostgreSQL | MySQL | Tailwind CSS | Alpine.js
- **Specialization:** Database-driven management systems, relational schema design, role-based authentication with OTP verification, and responsive user interfaces.

---

## 📁 Featured Projects Highlighted

1. **[HTCGSC Guidance Office Records Management System](https://github.com/bencariaga/htcgsc-gorms)**
    - _Tech Stack:_ Laravel, Livewire, Alpine.js, Tailwind CSS, PostgreSQL, Render
    - _Overview:_ A full-stack web application built to centralize student guidance records, referrals, and appointment scheduling for Holy Trinity College of General Santos City’s Guidance and Testing Center. Integrates Google Forms via Google Apps Script, password and email/SMS OTP verification, automated appointment reminders, Excel/PDF reports, and audit logs.
    - _Status:_ **Completed** (Technically deployed to Render during development/testing; not adopted in institutional production due to logistical issues.)

2. **[AMPING Medical Assistance Monitoring and Notification System](https://github.com/bencariaga/amping-mamans)**
    - _Tech Stack:_ Laravel, JavaScript, Bootstrap, MySQL
    - _Overview:_ A database-driven web application developed as an academic capstone project for General Santos City’s AMPING program. Digitizes applicant and patient records, automates assistance calculations, tracks budgets, generates printable Guarantee Letters, and sends one-way SMS updates via TextBee SMS API.
    - _Status:_ **Completed** (Tested via dry run at the AMPING office; not deployed to production due to logistical issues.)

3. **[Novel Book Maker](https://github.com/bencariaga/novel-book-maker)**
    - _Tech Stack:_ Laravel, Livewire, Alpine.js, Tailwind CSS
    - _Overview:_ A free, privacy-respecting web application for beginning novelists to plan stories, outline plots, and organize characters, settings, and timelines in one workspace.
    - _Status:_ **In Development** (Active personal priority; core features are still being built.)

4. **[Needle DAW](https://github.com/bencariaga/needle-daw)**
    - _Tech Stack:_ TypeScript, Tailwind CSS, React, Tauri
    - _Overview:_ An experimental desktop audio workstation concept aiming to pair the visual simplicity of an audio editor like Audacity with the capabilities of a DAW like FL Studio. Currently a UI prototype.
    - _Status:_ **Experimental** (Paused in favor of Novel Book Maker; may resume after v1.0.0.)

---

## 🛠️ Architecture & Tech Stack

- **Framework:** [Astro v7](https://astro.build/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with custom `@theme` tokens
- **Typography:** Local `Optimistic Display` & `Optimistic Text` web fonts with standard fallback stacks
- **Icons:** Font Awesome 6
- **Hosting / CI/CD:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

### Key Features

- **Working Light / Dark Theme:** Zero-flash script, system preference fallback, persistent choice via `localStorage`, and accessible toggle control.
- **Accessibility (WCAG 2.2 AA aligned):** Semantic HTML5 landmarks (`<header>`, `<main>`, `<nav>`, `<aside>`, `<footer>`), keyboard navigation, skip-to-content link, high contrast ratios, visible `:focus-visible` rings, and descriptive alternative text for informative assets.
- **Mobile Responsive:** A compact 5-column by 2-row navigation grid with direct section and social links.

---

## 💻 Local Development

### Prerequisites

- Node.js `>= 22.12.0`
- npm

### Installation & Execution

```bash
# Clone repository
git clone https://github.com/bencariaga/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Format code with Prettier
npm run format

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 📂 Repository Structure

```txt
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages automated deployment workflow
├── public/
│   ├── favicon.ico
│   └── images/                 # Project screenshots and authentic portrait
├── src/
│   ├── features/
│   │   ├── contact/            # Contact section
│   │   ├── education/          # Education section and data
│   │   ├── footer/             # Site footer
│   │   ├── hero/               # Hero, tech stack showcase, and data
│   │   ├── interests/          # Interests section and data
│   │   ├── navigation/         # Sticky navigation and link data
│   │   ├── projects/           # Project cards and data
│   │   └── skills/             # Skills section and data
│   ├── data/
│   │   └── social-links.ts     # Shared social links
│   ├── layouts/
│   │   └── Layout.astro        # HTML head metadata, theme script, skip link
│   ├── pages/
│   │   ├── Home.astro          # Structured landing view
│   │   └── index.astro         # Main entry point
│   ├── scripts/                # Browser-side theme behavior
│   ├── fonts/                  # Self-hosted web fonts (WOFF2)
│   └── styles/
│       └── global.css          # Design tokens, font faces, layout resets, and focus rings
├── astro.config.mjs            # Astro configuration with site & base path (/portfolio)
├── package.json
└── tsconfig.json
```

---

## 📬 Contact & Links

- **Email:** [bencariaga13@gmail.com](mailto:bencariaga13@gmail.com)
- **LinkedIn:** [linkedin.com/in/benhur-cariaga](https://www.linkedin.com/in/benhur-cariaga/)
- **GitHub:** [github.com/bencariaga](https://github.com/bencariaga)
- **Portfolio Live:** [https://bencariaga.github.io/portfolio/](https://bencariaga.github.io/portfolio/)
