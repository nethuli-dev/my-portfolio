# 🌟 Nethuli Nathara — Personal Developer Portfolio

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com)
[![React](https://img.shields.io/badge/React-19-blue?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> A modern, high-performance personal portfolio showcasing intelligent AI solutions, evidence-based Retrieval-Augmented Generation (RAG) systems, autonomous agents, and full-stack software applications.

---

## 🚀 Live Demo

- **Production Deployment:** Deployed on **[Vercel](https://vercel.com)**
- **Repository:** [github.com/nethuli-dev/my-portfolio](https://github.com/nethuli-dev/my-portfolio)

---

## ✨ Features & Highlights

- **⚡ Modern Tech Stack**: Built with React 19, TypeScript, and Vite for lightning-fast HMR and optimized builds.
- **🎨 Sleek Dark Space Aesthetic**: High-contrast typography (`Syne` heading + `Manrope` body), subtle starry glow effects, and modern glassmorphism.
- **🌀 Dynamic Hero Section**:
  - Rotating role transitions powered by Framer Motion.
  - Clean two-column layout with a portrait frame and quick-access social links.
  - Direct resume download and work CTA buttons.
- **🏆 Hackathon & Experience Showcase**:
  - Highlights the **SLIIT CodeFest AI Innovation Challenge (Powered by IFS)** — *🏆 Merit Award (4th Place) | Top 10 Finalist*.
  - 2x2 responsive image grid with interactive highlights and tech tags.
- **💼 Interactive Projects Showcase**:
  - Detailed case studies of AI systems (Agentic RAG, Nexora AI, Semester Risk Analyzer, Pacman AI) and full-stack platforms (LifeLink, Sahaaya, Movie Rental).
- **📜 Certifications & Licenses Gallery**:
  - Categorized filtering (*AI & Agentic Systems*, *Machine Learning & Data*, *Python Programming*).
  - Horizontal carousel and grid toggle view modes.
  - Interactive certificate preview modal supporting full-resolution images and credential PDFs with zero clutter.
- **📬 Contact & Socials**:
  - Integrated contact form with quick mailto trigger and direct social connect links (LinkedIn, GitHub, Email, Instagram).
- **🌊 Smooth Scrolling**: Integrated [Lenis Smooth Scroll](https://lenis.darkroom.engineering/) for fluid page navigation.

---

## 🛠️ Tech Stack & Libraries

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | [React 19](https://react.dev/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool & Bundler** | [Vite 8](https://vite.dev/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) + Custom CSS Glassmorphism |
| **Animations & Motion** | [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://greensock.com/gsap/) |
| **Smooth Scroll** | [@studio-freight/lenis](https://lenis.darkroom.engineering/) |
| **Icons** | [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/) |
| **Linter & Tools** | [Oxlint](https://oxc.rs/) |
| **Hosting & CI/CD** | [Vercel](https://vercel.com/) |

---

## 📂 Project Structure

```text
my-portfolio/
├── public/                 # Static assets (favicons, CV PDF, icons)
├── src/
│   ├── animations/         # Custom animation utilities and transitions
│   ├── assets/             # Images, certifications, project screenshots, and icons
│   │   ├── certifications/ # Certificate images and verified credential PDFs
│   │   ├── experience/     # Hackathon & event showcase photography
│   │   ├── images/         # Profile and avatar media
│   │   └── projects/       # Project UI mockups and demo previews
│   ├── components/         # Modular React components
│   │   ├── CertificationsSection.tsx # Filterable certification cards & modal viewer
│   │   ├── ContactSection.tsx        # Interactive contact form & connect links
│   │   ├── ExperienceShowcase.tsx    # 2x2 photo grid & hackathon achievements
│   │   ├── Flashlight.tsx            # Ambient cursor glow effect
│   │   ├── Hero.tsx                  # Hero section with animated role carousel
│   │   ├── Navbar.tsx                # Responsive top navigation bar
│   │   ├── ProjectStory.tsx          # Project details & case study storytelling
│   │   └── SkillsMap.tsx             # Interactive technical skills grid
│   ├── data/               # Structured data files (projects, certifications)
│   ├── App.css             # Main styling, responsive layouts & glassmorphism
│   ├── App.tsx             # Primary layout and portfolio view assembly
│   ├── index.css           # Base styles, fonts, and CSS reset
│   └── main.tsx            # Application entry point
├── vercel.json             # Vercel deployment and SPA routing configuration
├── vite.config.ts          # Vite build config with Tailwind v4 plugin
├── package.json            # Scripts and dependencies
└── README.md               # Repository documentation
```

---

## 💻 Getting Started Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/nethuli-dev/my-portfolio.git
   cd my-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser to view the application with Hot Module Replacement (HMR).

---

## 📦 Available Scripts

In the project directory, you can run:

- `npm run dev` — Runs the application in development mode with HMR.
- `npm run build` — Type-checks TypeScript (`tsc -b`) and compiles production assets into `dist/`.
- `npm run preview` — Locally preview the production build at `http://localhost:4173`.
- `npm run lint` — Runs ultra-fast code linting via [Oxlint](https://oxc.rs/).

---

## 🌐 Deployment

This project is configured for seamless deployment on **[Vercel](https://vercel.com/)**:

1. Push your latest commits to your `main` branch on GitHub.
2. Import the repository into your Vercel Dashboard.
3. Vercel automatically detects the Vite framework and runs `npm run build` with output directory `dist`.
4. Any future push to `main` triggers an automatic continuous deployment pipeline.

---

## 📬 Contact & Connect

**Nethuli Nathara**  
AI Undergraduate & Developer — Colombo, Sri Lanka  

- **LinkedIn:** [linkedin.com/in/nethuli-dhanapala-b84b69385](https://www.linkedin.com/in/nethuli-dhanapala-b84b69385/)
- **GitHub:** [github.com/nethuli-dev](https://github.com/nethuli-dev)
- **Email:** [natharadhanapala@gmail.com](mailto:natharadhanapala@gmail.com)
- **Instagram:** [@nethuli06](https://www.instagram.com/nethuli06/)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
