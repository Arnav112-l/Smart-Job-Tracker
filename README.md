# Smart Job Tracker

[![CI](https://github.com/code-gamerr/Smart-Job-Tracker/actions/workflows/ci.yml/badge.svg)](https://github.com/code-gamerr/Smart-Job-Tracker/actions/workflows/ci.yml)
[![Deploy](https://github.com/code-gamerr/Smart-Job-Tracker/actions/workflows/deploy.yml/badge.svg)](https://github.com/code-gamerr/Smart-Job-Tracker/actions/workflows/deploy.yml)

A modern, feature-rich job application tracker built with React 18, Vite 8, and Framer Motion. Track your job search pipeline, visualize progress, and stay organized throughout your career journey.

🔗 **[Live Demo](https://code-gamerr.github.io/Smart-Job-Tracker/)**

## ✨ Features

### Core Functionality
- **📊 Dashboard Analytics** - Real-time metrics, charts, and application progress visualization
- **📝 Job Management** - Add, edit, and delete job applications with comprehensive details
- **🔍 Live Search** - Debounced search across company names and job roles
- **🎯 Advanced Filters** - Multi-criteria filtering by status, platform, and location type
- **📈 Pipeline Tracking** - Quick-filter tabs by application stage (Applied, Interviewing, Offer, Rejected)
- **⭐ Bookmarks** - Mark and track high-priority applications
- **🔄 Flexible Sorting** - Sort by application date, salary range, or company name
- **💾 Local Persistence** - All data stored in browser localStorage (no backend required)

### Design & UX
- **🎨 Smooth Animations** - Polished Framer Motion transitions throughout the interface
- **♿ Accessibility** - Full keyboard navigation, ARIA labels, and WCAG 2.1 AA compliance
- **📱 Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **🎭 Motion Settings** - Respects `prefers-reduced-motion` for accessibility

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/code-gamerr/Smart-Job-Tracker.git
cd Smart-Job-Tracker

# Install dependencies
npm ci

# Start development server
npm run dev
```

The app will open at `http://localhost:3000`

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint on source files |
| `npm test` | Run test suite with Vitest |
| `npm run test:watch` | Run tests in watch mode |

## 🏗️ Tech Stack

### Core
- **[React 18](https://react.dev/)** - UI library with concurrent features
- **[Vite 8](https://vite.dev/)** - Lightning-fast build tool and dev server
- **[React Router 7](https://reactrouter.com/)** - Client-side routing

### UI & Styling
- **[Tailwind CSS 3](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion 11](https://www.framer.com/motion/)** - Production-ready animation library
- **[Recharts 2](https://recharts.org/)** - Composable charting library
- **[Lucide React](https://lucide.dev/)** - Beautiful & consistent icons

### Forms & Validation
- **[React Hook Form 7](https://react-hook-form.com/)** - Performant form handling
- **[Yup](https://github.com/jquense/yup)** - Schema validation

### Testing
- **[Vitest 5](https://vitest.dev/)** - Next generation testing framework
- **[Testing Library](https://testing-library.com/)** - User-centric testing utilities
- **[jsdom](https://github.com/jsdom/jsdom)** - DOM implementation for Node.js

## 📂 Project Structure

```
src/
├── animations/          # Framer Motion animation tokens and variants
│   ├── tokens.js       # Animation timing and easing constants
│   └── variants.js     # Reusable animation variants
├── components/          # Reusable UI components
│   ├── Layout.jsx      # Main layout wrapper
│   └── ui/             # UI primitives (Button, Badge, Modal, etc.)
├── context/            # React Context providers
│   └── JobsContext.jsx # Global jobs state management
├── features/           # Feature-specific components
│   └── jobs/          # Job application feature components
├── hooks/             # Custom React hooks
│   ├── useAnimatedCounter.js
│   ├── useDebounce.js
│   ├── useFilteredJobs.js
│   └── usePipelineCounts.js
├── pages/             # Route page components
│   ├── Dashboard.jsx
│   ├── JobsList.jsx
│   ├── AddJob.jsx
│   ├── EditJob.jsx
│   └── Bookmarks.jsx
├── test/              # Test configuration
│   └── setup.js
├── App.jsx            # Root application component
├── main.jsx           # Application entry point
└── index.css          # Global styles and Tailwind imports
```

## 🧪 Testing

The project includes comprehensive test coverage for core features:

- **Context Tests** - JobsContext reducer and state management
- **Hook Tests** - useFilteredJobs and usePipelineCounts logic
- **21 total test cases** covering filtering, sorting, bookmarking, and data persistence

```bash
# Run all tests
npm test

# Run tests in watch mode during development
npm run test:watch
```

## 🔒 Security

- **Secret Scanning** - Automated gitleaks checks in CI
- **Dependency Audits** - npm audit runs on every push
- **Zero High/Critical Vulnerabilities** - Maintained clean security posture
- **Regular Updates** - Dependencies kept current with security patches

## 🌐 Deployment

The app automatically deploys to GitHub Pages on every push to `main`:

1. CI runs tests, linting, and security checks
2. Build creates optimized production bundle
3. GitHub Actions deploys to Pages with proper SPA routing

**Note:** After merging, enable GitHub Pages in repository settings:
- Go to Settings → Pages
- Set Source to "GitHub Actions"

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- UI styling with [Tailwind CSS](https://tailwindcss.com/)

---

Made with ❤️ for job seekers everywhere. Good luck with your applications! 🎉
