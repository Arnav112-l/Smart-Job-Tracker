import { motion } from 'framer-motion'

const tabs = ['All', 'Applied', 'Interviewing', 'Offer', 'Rejected']

export function PipelineTabs({ activeTab, setActiveTab, counts }) {
  return (
    <div className="flex gap-2 border-b overflow-x-auto">
      {tabs.map(tab => {
        const count = tab === 'All' 
          ? Object.values(counts).reduce((a, b) => a + b, 0)
          : counts[tab] || 0
        
        return (
          <motion.button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative px-4 py-2 text-sm font-medium whitespace-nowrap ${
              activeTab === tab
                ? 'text-primary-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab}
            {count > 0 && (
              <motion.span
                className="ml-2 text-xs"
                key={count}
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                ({count})
              </motion.span>
            )}
            {activeTab === tab && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600"
                layoutId="activeTab"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </motion.button>
        )
      })}
    </div>
  )
}
