import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { useState } from 'react'

export function SearchBar({ searchQuery, setSearchQuery, resultCount }) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div className="flex-1 relative">
      <motion.div
        className="relative"
        animate={{ 
          width: isFocused ? '100%' : '100%'
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <Search 
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" 
          size={20} 
        />
        <motion.input
          type="text"
          placeholder="Search by company or role..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg focus-ring"
          animate={{
            borderColor: isFocused ? '#3b82f6' : '#e5e7eb',
            boxShadow: isFocused ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : '0 0 0 0px rgba(59, 130, 246, 0)'
          }}
        />
      </motion.div>
      {searchQuery && (
        <motion.span
          className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center"
          initial={{ scale: 0, y: 10 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0, y: -10 }}
          key={resultCount}
        >
          {resultCount}
        </motion.span>
      )}
    </div>
  )
}
