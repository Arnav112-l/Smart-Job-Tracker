# Smart Job Tracker Dashboard

A full-featured React application for managing job applications with advanced Framer Motion animations.

## Features

- **Dashboard Analytics** - View metrics, charts, and job search progress
- **Job Management** - Add, edit, delete job applications with full validation
- **Live Search** - Debounced search across company names and roles
- **Advanced Filters** - Filter by status, platform, and location type
- **Pipeline Tabs** - Quick-filter by application stage
- **Bookmarks** - Save high-priority applications
- **Sorting** - Sort by date, salary, or company name
- **Animations** - Smooth Framer Motion transitions throughout

## Tech Stack

- React 18
- React Router v6
- Framer Motion v11
- React Hook Form + Yup
- Recharts
- Tailwind CSS
- Vite

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── animations/          # Animation tokens and variants
├── components/          # Reusable UI components
├── context/            # Global state management
├── features/           # Feature-specific components
│   └── jobs/          # Job application features
├── hooks/             # Custom React hooks
└── pages/             # Route pages
```

## Accessibility

- Keyboard navigation support
- ARIA labels and live regions
- Focus management
- Respects `prefers-reduced-motion`
- WCAG 2.1 AA compliant

## Data Persistence

All data is stored in browser localStorage. No backend required.

## License

MIT
