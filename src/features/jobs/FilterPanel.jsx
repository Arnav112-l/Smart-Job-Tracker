import { motion, AnimatePresence } from 'framer-motion'
import { Filter, X, ArrowUpDown } from 'lucide-react'
import { useState } from 'react'

const statusOptions = ['Applied', 'Interviewing', 'Offer', 'Rejected']
const platformOptions = ['LinkedIn', 'Company Site', 'Referral', 'Job Board', 'Other']
const locationTypeOptions = ['On-site', 'Remote', 'Hybrid']

export function FilterPanel({ filters, setFilters, sortBy, setSortBy }) {
  const [isOpen, setIsOpen] = useState(false)

  const activeFilterCount = 
    filters.status.length + filters.platform.length + filters.locationType.length

  const toggleFilter = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(v => v !== value)
        : [...prev[category], value]
    }))
  }

  const clearFilters = () => {
    setFilters({ status: [], platform: [], locationType: [] })
  }

  const toggleSort = (field) => {
    if (sortBy?.field === field) {
      setSortBy(sortBy.direction === 'asc' 
        ? { field, direction: 'desc' }
        : null
      )
    } else {
      setSortBy({ field, direction: 'asc' })
    }
  }

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 focus-ring relative"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Filter size={20} />
        <span>Filters</span>
        {activeFilterCount > 0 && (
          <motion.span
            className="bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ type: 'spring', stiffness: 400 }}
            key={activeFilterCount}
          >
            {activeFilterCount}
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border p-4 z-20"
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Filters & Sort</h3>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="space-y-4">
              <FilterSection
                title="Status"
                options={statusOptions}
                selected={filters.status}
                onToggle={(value) => toggleFilter('status', value)}
              />
              <FilterSection
                title="Platform"
                options={platformOptions}
                selected={filters.platform}
                onToggle={(value) => toggleFilter('platform', value)}
              />
              <FilterSection
                title="Location Type"
                options={locationTypeOptions}
                selected={filters.locationType}
                onToggle={(value) => toggleFilter('locationType', value)}
              />

              <div className="border-t pt-4">
                <h4 className="font-medium text-sm mb-2">Sort By</h4>
                <div className="space-y-2">
                  <SortButton
                    label="Applied Date"
                    field="appliedDate"
                    sortBy={sortBy}
                    onToggle={toggleSort}
                  />
                  <SortButton
                    label="Salary"
                    field="salary"
                    sortBy={sortBy}
                    onToggle={toggleSort}
                  />
                  <SortButton
                    label="Company Name"
                    field="companyName"
                    sortBy={sortBy}
                    onToggle={toggleSort}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FilterSection({ title, options, selected, onToggle }) {
  return (
    <div>
      <h4 className="font-medium text-sm mb-2">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {options.map(option => {
          const isSelected = selected.includes(option)
          return (
            <motion.button
              key={option}
              onClick={() => onToggle(option)}
              className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                isSelected
                  ? 'bg-primary-100 border-primary-600 text-primary-700'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: isSelected ? [1, 1.1, 1] : 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {option}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

function SortButton({ label, field, sortBy, onToggle }) {
  const isActive = sortBy?.field === field
  const direction = sortBy?.direction

  return (
    <motion.button
      onClick={() => onToggle(field)}
      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm ${
        isActive ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-50'
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <span>{label}</span>
      {isActive && (
        <motion.div
          animate={{ rotate: direction === 'desc' ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <ArrowUpDown size={16} />
        </motion.div>
      )}
    </motion.button>
  )
}
