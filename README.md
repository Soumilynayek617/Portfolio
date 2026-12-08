<div align="center">

# Soumily Nayek — Personal Portfolio

**Aspiring Product Manager · Business Developer · Tech Enthusiast**  
*B.Tech. (Hons.) in Mining Engineering · IIT Kharagpur*

[![React](https://img.shields.io/badge/React-19-C05850?style=for-the-badge&logo=react&logoColor=F1ECE1)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-505668?style=for-the-badge&logo=typescript&logoColor=F1ECE1)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-E2AB7F?style=for-the-badge&logo=vite&logoColor=252129)](https://vite.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-3A353F?style=for-the-badge&logo=framer&logoColor=F1ECE1)](https://www.framer.com/motion/)

[Live Portfolio](https://soumily.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/soumily-nayek-1a57252b6/) · [GitHub](https://github.com/Soumilynayek617) · [Email](mailto:soumilynayek05@gmail.com)

</div>

---

## Overview

A modern, multi-page personal portfolio built with **React**, **TypeScript**, **Vite**, and **Framer Motion**. It highlights product management internships, analytics and research projects, national-level case competitions (with embedded pitch decks and case studies), technical skills, and campus leadership at **IIT Kharagpur**.

## Key Sections

| Page | Route | Highlights |
| :--- | :--- | :--- |
| **Home** | `/` | Interactive particle canvas, animated hero typography, resume link, and key stats |
| **About** | `/about` | Bio, education timeline, core competencies, and relevant coursework |
| **Internships** | `/internships` | Expandable timeline covering Arihant Capital, Cantilever Labs, PM Ready, Seekfactory, InvestMates, and IIT KGP research, with linked teardown decks |
| **Projects** | `/projects` | Category-filtered showcase featuring telemedicine UX analytics, BioLoop, web apps, IoT, and 3D/GIS research |
| **Competitions** | `/competitions` | 2-column grid of case & product competitions (Sundaram Pitch Fest, Axis Moves 2025, IIM Indore Anveshan, GreatStep, Kshitij) with linked pitch decks |
| **Skills** | `/skills` | Interactive Bento matrix organized across Product Management, Analytics, Languages & Software, and Soft Skills |
| **Extra** | `/extracurricular` | Positions of Responsibility (TechMES, SN/IG Hall, Druheen) and extracurricular achievements |

## Color Theme

Designed around a warm, editorial dark palette:

| Swatch | Hex | Role |
| :--- | :--- | :--- |
| Deep Charcoal | `#3A353F` | Card & elevated surfaces (`#252129` base canvas) |
| Muted Slate | `#505668` | Secondary surfaces & subtle accents |
| Warm Cream | `#F1ECE1` | Primary typography & high-contrast highlights |
| Terracotta | `#C05850` | Primary brand accent & interactive states |
| Warm Sand | `#E2AB7F` | Secondary accent, tags & gradient pairings |

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Routing:** React Router v7
- **Animations:** Framer Motion & GSAP
- **Styling & Icons:** Tailwind CSS v4, custom CSS design tokens, React Icons

## Project Structure

```text
Portfolio/
├── public/                 # Static assets, CV, profile photo & competition/internship PDFs
├── src/
│   ├── components/         # Navbar, CustomCursor, LoadingScreen, BackToTop, AnimatedSection
│   ├── data/
│   │   └── portfolio.ts    # Centralized portfolio data (experience, projects, skills, etc.)
│   ├── pages/              # Home, About, Internships, Projects, Competitions, Skills, Extracurricular
│   ├── App.tsx             # Route definitions & layout shell
│   └── index.css           # Global design system & theme variables
├── index.html
└── package.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

---

<div align="center">
  Built with care by <strong>Soumily Nayek</strong> · IIT Kharagpur
</div>
