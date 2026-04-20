import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useJobs } from '../context/JobsContext'
import { useDebounce } from '../hooks/useDebounce'
import { useFilteredJobs } from '../hooks/useFilteredJobs'
import { usePipelineCounts } from '../hooks/usePipelineCounts'
import { PageWrapper } from '../components/ui/PageWrapper'
import { JobCard } from '../features/jobs/JobCard'
import { SearchBar } from '../features/jobs/SearchBar'
import { FilterPanel } from '../features/jobs/FilterPanel'
import { PipelineTabs } from '../features/jobs/PipelineTabs'
import { springs } from '../animations/tokens'

export function JobsList() {
  const { state } = useJobs()
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({ status: [], platform: [], locationType: [] })
  const [sortBy, setSortBy] = useState(null)
  const [activeTab, setActiveTab] = useState('All')

  const debouncedSearch = useDebounce(searchQuery, 500)

  // Apply tab filter
  const tabFilteredJobs = activeTab === 'All' 
    ? state.jobs 
    : state.jobs.filter(job => job.status === activeTab)

  const filteredJobs = useFilteredJobs(tabFilteredJobs, filters, debouncedSearch, sortBy)
  const counts = usePipelineCounts(state.jobs)

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Job Applications</h1>
          <p className="text-gray-600 mt-1">Manage and track all your applications</p>
        </div>

        <PipelineTabs 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          counts={counts}
        />

        <div className="flex flex-col sm:flex-row gap-4">
          <SearchBar 
            searchQuery={searchQuery} 
            setSearchQuery={setSearchQuery}
            resultCount={filteredJobs.length}
          />
          <FilterPanel 
            filters={filters} 
            setFilters={setFilters}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>

        {filteredJobs.length === 0 ? (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: [0, -12, 0] }}
            transition={{ 
              y: { repeat: 3, duration: 0.6 },
              opacity: { duration: 0.3 }
            }}
          >
            <p className="text-gray-500 text-lg">No applications found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search query</p>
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
              {filteredJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  )
}
