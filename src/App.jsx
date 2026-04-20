import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { JobsProvider } from './context/JobsContext'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { JobsList } from './pages/JobsList'
import { AddJob } from './pages/AddJob'
import { EditJob } from './pages/EditJob'
import { Bookmarks } from './pages/Bookmarks'

function App() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <MotionConfig reducedMotion={prefersReducedMotion ? 'always' : 'never'}>
      <JobsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="jobs" element={<JobsList />} />
              <Route path="jobs/new" element={<AddJob />} />
              <Route path="jobs/:id/edit" element={<EditJob />} />
              <Route path="bookmarks" element={<Bookmarks />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </JobsProvider>
    </MotionConfig>
  )
}

export default App
