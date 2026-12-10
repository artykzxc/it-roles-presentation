# IT Roles — Premium Edition

![Version](https://img.shields.io/badge/version-2.0.0-38bdf8?style=for-the-badge)
![Reveal.js](https://img.shields.io/badge/Reveal.js-6.0.2-F2E142?style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-8.4.2-646CFF?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=for-the-badge)
![Status](https://img.shields.io/badge/status-tested-22c55e?style=for-the-badge)

> Understanding the people, responsibilities, technologies and processes behind modern software products.

An interactive educational web presentation exploring IT professions, software engineering, team structures and the complete product development lifecycle.

Built with Reveal.js, Vite and vanilla JavaScript, featuring a custom visual design system and interactive learning modules.

---

## Project Overview

IT Roles is designed to help students, aspiring developers and technology enthusiasts understand how modern IT projects are organized.

The presentation goes beyond traditional static slides by combining educational content with interactive simulations, visual explanations and practical exercises.

## Key Features

- 30 educational slides
- Interactive navigation system
- Searchable IT role explorer
- Interactive team builder
- Software development lifecycle simulator
- Client-server request simulation
- Six project complexity levels
- Interactive habit tracker demonstration
- Release readiness checklist
- Knowledge assessment quiz
- Randomized quiz questions and answers
- Persistent quiz results
- Three visual themes
- Animated particle background
- Optional sound effects
- Fullscreen presentation mode
- Responsive mobile interface
- Reduced-motion support
- Adaptive performance mode
- Speaker notes for all slides

## Educational Content

| Module | Topics |
|---|---|
| Foundations | IT roles, responsibilities and project structure |
| Product & Business | Product management, project management and executive roles |
| Analysis & Design | Business analysis, system analysis, UX and UI |
| Engineering | Frontend, backend, full-stack and software architecture |
| Quality & Security | Testing, quality assurance and cybersecurity |
| Infrastructure | DevOps, cloud infrastructure and reliability |
| Data & AI | Analytics, data engineering and artificial intelligence |
| Team Architecture | Team composition and responsibility distribution |
| Solo Development | Independent development and project complexity |
| Practical Learning | Case studies, release preparation and assessment |

## Interactive Learning Modules

### Role Explorer

Explore IT professions through searchable descriptions, categories, responsibilities and required skills.

### Team Builder

Experiment with teams of different sizes and understand how responsibilities can be distributed between team members.

### Lifecycle Simulator

Explore the stages of software development, from initial discovery to deployment and maintenance.

### Request Simulator

Visualize communication between the client, server and database.

### Project Complexity

Explore six levels of project complexity and understand how engineering requirements evolve as products grow.

### Release Checklist

Evaluate essential release preparation tasks using an interactive readiness indicator.

### Knowledge Quiz

Test your understanding of IT roles and software engineering concepts through an interactive assessment.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic presentation structure |
| CSS3 | Custom design system and animations |
| JavaScript ES2022 | Interactive application logic |
| Reveal.js | Presentation engine |
| Vite | Development server and production bundling |
| Canvas API | Animated visual effects |
| Web Audio API | Optional interface sounds |
| Local Storage | Persistent application preferences |
| GitHub Actions | Automated deployment pipeline |
| GitHub Pages | Planned static website hosting |

## Visual Design

The custom design system combines:

- Glassmorphism-inspired components
- Gradient accents
- Animated orbital elements
- Responsive layouts
- Interactive diagrams
- Microinteractions
- Accessible interface states
- Adaptive visual effects

### Available Themes

| Theme | Visual Direction |
|---|---|
| Dark | Deep backgrounds and luminous accents |
| Light | Clean and readable light interface |
| Aurora | Atmospheric gradient-based appearance |

## Project Structure

```text
it-roles-presentation/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── assets/
├── css/
│   └── style.css
├── js/
│   └── logic.js
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Application Architecture

```mermaid
flowchart TD
    A[index.html] --> B[Reveal.js Engine]
    C[style.css] --> B
    D[logic.js] --> B
    D --> E[Interactive Modules]
    D --> F[Theme and Sound]
    D --> G[Performance Management]
    D --> H[Local Storage]
    B --> I[Vite Production Build]
    I --> J[GitHub Pages]
```

## Getting Started

### Requirements

- Node.js 22.12+ or a compatible newer version
- npm
- Git
- Modern web browser

### Installation

```bash
git clone https://github.com/artykzxc/it-roles-presentation.git

cd it-roles-presentation

npm ci
```

### Development

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

### Syntax Check

```bash
npm run check
```

### Production Build

```bash
npm run build
```

The production output is generated inside the `dist/` directory.

### Production Preview

```bash
npm run preview
```

Open:

```text
http://localhost:4173
```

## Available Commands

| Command | Description |
|---|---|
| `npm ci` | Install locked dependencies |
| `npm run dev` | Start the development server |
| `npm run check` | Validate JavaScript syntax |
| `npm run build` | Generate production assets |
| `npm run preview` | Preview the production build |

## Performance

The presentation includes several performance-oriented mechanisms:

- Adaptive particle rendering
- Reduced-motion support
- Low-performance mode
- Optimized production assets
- Lightweight vanilla JavaScript architecture
- Responsive interface components

### Latest Local Build

| Asset | Original | Gzip |
|---|---:|---:|
| HTML | 95.13 kB | 17.84 kB |
| CSS | 101.49 kB | 21.38 kB |
| JavaScript | 147.46 kB | 41.22 kB |
| Total | 344.08 kB | 80.44 kB |

Local build completed in 167 ms.

Build times may vary depending on hardware and environment.

## Quality Assurance

The project has undergone local development testing, including successful JavaScript syntax validation and production compilation.

Further improvements may include automated browser tests, accessibility audits and cross-device performance benchmarks.

## Deployment

The project is designed for static deployment using GitHub Pages.

The planned deployment workflow:

```text
Source Code
    ↓
GitHub Repository
    ↓
GitHub Actions
    ↓
Dependency Installation
    ↓
Syntax Validation
    ↓
Production Build
    ↓
GitHub Pages
```

Public deployment is pending.

## Version History

### v2.0.0 — Premium Edition

- Expanded educational content
- Improved presentation structure
- Speaker notes for all slides
- Enhanced visual design system
- Improved animations and microinteractions
- Enhanced role search and filtering
- Improved interactive simulations
- Randomized quiz mechanics
- Improved state persistence
- Accessibility improvements
- Adaptive performance enhancements

### v1.0.0 — Initial Edition

- Initial presentation architecture
- 30 educational slides
- Core interactive modules
- Reveal.js integration
- Custom CSS design system
- Basic responsive interface

## Educational Purpose

This project is intended for educational presentations, independent learning and introductory software engineering studies.

Its central idea is that IT roles represent responsibilities rather than simply job titles. A single person may perform several roles, while larger projects require more specialized teams.

## Author

**Artyk**

GitHub: [@artykzxc](https://github.com/artykzxc)

## License

This project is licensed under the [MIT License](LICENSE).

---

**IT Roles — Premium Edition**

Learn the roles. Understand the system. Build better products.
