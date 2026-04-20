import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { MapPin, DollarSign, Calendar, Edit, Trash2, Star } from 'lucide-react'
import { format } from 'date-fns'
import { useJobs } from '../../context/JobsContext'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'
import { useState } from 'react'

export function JobCard({ job }) {
  const navigate = useNavigate()
  const { state, dispatch } = useJobs()
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  
  const isBookmarked = state.bookmarks.includes(job.id)

  const handleDelete = () => {
    dispatch({ type: 'DELETE_JOB', payload: job.id })
    setShowDeleteModal(false)
  }

  const handleBookmark = () => {
    dispatch({ type: 'TOGGLE_BOOKMARK', payload: job.id })
  }

  return (
    <>
      <motion.div
        className="bg-white rounded-xl shadow-sm border p-6 relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0, height: 0 }}
        whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
        whileTap={{ scale: 0.98 }}
        layout
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">{job.companyName}</h3>
            <p className="text-gray-600">{job.jobRole}</p>
          </div>
          <motion.button
            onClick={handleBookmark}
            className="text-gray-400 hover:text-yellow-500 focus-ring rounded"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: isBookmarked ? 360 : 0 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <Star 
              size={20} 
              fill={isBookmarked ? 'currentColor' : 'none'}
              className={isBookmarked ? 'text-yellow-500' : ''}
            />
          </motion.button>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin size={16} className="mr-2" />
            {job.location} {job.locationType && `• ${job.locationType}`}
          </div>
          {job.salaryMin && job.salaryMax && (
            <div className="flex items-center text-sm text-gray-600">
              <DollarSign size={16} className="mr-2" />
              ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}
            </div>
          )}
          <div className="flex items-center text-sm text-gray-600">
            <Calendar size={16} className="mr-2" />
            Applied {format(new Date(job.appliedDate), 'MMM dd, yyyy')}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Badge status={job.status} />
          <div className="flex gap-2">
            <motion.button
              onClick={() => navigate(`/jobs/${job.id}/edit`)}
              className="p-2 text-gray-600 hover:text-primary-600 focus-ring rounded"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Edit size={18} />
            </motion.button>
            <motion.button
              onClick={() => setShowDeleteModal(true)}
              className="p-2 text-gray-600 hover:text-red-600 focus-ring rounded"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Trash2 size={18} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Application"
      >
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete the application for {job.jobRole} at {job.companyName}? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </>
  )
}
