import { motion, AnimatePresence } from 'framer-motion'
import { useJobs } from '../context/JobsContext'
import { PageWrapper } from '../components/ui/PageWrapper'
import { JobCard } from '../features/jobs/JobCard'

export function Bookmarks() {
  const { state } = useJobs()
  
  const bookmarkedJobs = state.jobs.filter(job => 
    state.bookmarks.includes(job.id)
  )

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bookmarked Applications</h1>
          <p className="text-gray-600 mt-1">Your saved high-priority applications</p>
        </div>

        {bookmarkedJobs.length === 0 ? (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-gray-500 text-lg">No bookmarked applications yet</p>
            <p className="text-gray-400 text-sm mt-2">Star applications to save them here</p>
          </motion.div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.05
                }
              }
            }}
          >
            <AnimatePresence mode="popLayout">
              {bookmarkedJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  )
}
