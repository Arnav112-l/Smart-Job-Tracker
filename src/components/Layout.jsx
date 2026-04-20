import { Outlet, NavLink } from 'react-router-dom'
import { LayoutDashboard, Briefcase, Plus, Bookmark } from 'lucide-react'
import { motion } from 'framer-motion'
import { useJobs } from '../context/JobsContext'

export function Layout() {
  const { state } = useJobs()
  const bookmarkCount = state.bookmarks.length

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/jobs', icon: Briefcase, label: 'Jobs' },
    { to: '/jobs/new', icon: Plus, label: 'Add Job' },
    { to: '/bookmarks', icon: Bookmark, label: 'Bookmarks', count: bookmarkCount }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm border-b sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-primary-600">Smart Job Tracker</h1>
            <nav className="flex gap-1">
              {navItems.map(({ to, icon: Icon, label, count }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-lg transition-colors relative ${
                      isActive
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`
                  }
                >
                  <Icon size={20} />
                  <span className="hidden sm:inline">{label}</span>
                  {count > 0 && (
                    <motion.span
                      className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                      key={count}
                    >
                      {count}
                    </motion.span>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}
