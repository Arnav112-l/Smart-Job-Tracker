import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../../components/ui/Button'
import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

const schema = yup.object({
  companyName: yup.string().required('Company name is required'),
  jobRole: yup.string().required('Job role is required'),
  location: yup.string().required('Location is required'),
  locationType: yup.string().required('Location type is required'),
  salaryMin: yup.number().positive('Must be positive').nullable(),
  salaryMax: yup.number().positive('Must be positive').nullable(),
  platform: yup.string().required('Platform is required'),
  status: yup.string().required('Status is required'),
  appliedDate: yup.date().required('Applied date is required'),
  interviewDate: yup.date().nullable(),
  notes: yup.string()
})

export function JobForm({ initialData, onSubmit, onCancel }) {
  const [showSuccess, setShowSuccess] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialData || {
      locationType: 'On-site',
      platform: 'LinkedIn',
      status: 'Applied'
    }
  })

  const onFormSubmit = async (data) => {
    await onSubmit(data)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 2000)
  }

  return (
    <AnimatePresence mode="wait">
      {showSuccess ? (
        <motion.div
          key="success"
          className="bg-white rounded-xl shadow-sm border p-12 text-center"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
          >
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900">Success!</h2>
          <p className="text-gray-600 mt-2">Application saved successfully</p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit(onFormSubmit)}
          className="bg-white rounded-xl shadow-sm border p-6 space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <motion.div
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } }
            }}
            initial="hidden"
            animate="visible"
          >
            <FormField
              label="Company Name"
              error={errors.companyName}
              required
            >
              <input
                {...register('companyName')}
                className="w-full px-4 py-2 border rounded-lg focus-ring"
              />
            </FormField>

            <FormField
              label="Job Role / Title"
              error={errors.jobRole}
              required
            >
              <input
                {...register('jobRole')}
                className="w-full px-4 py-2 border rounded-lg focus-ring"
              />
            </FormField>

            <FormField
              label="Location"
              error={errors.location}
              required
            >
              <input
                {...register('location')}
                placeholder="City, State"
                className="w-full px-4 py-2 border rounded-lg focus-ring"
              />
            </FormField>

            <FormField
              label="Location Type"
              error={errors.locationType}
              required
            >
              <select
                {...register('locationType')}
                className="w-full px-4 py-2 border rounded-lg focus-ring"
              >
                <option value="On-site">On-site</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                label="Min Salary"
                error={errors.salaryMin}
              >
                <input
                  type="number"
                  {...register('salaryMin')}
                  className="w-full px-4 py-2 border rounded-lg focus-ring"
                />
              </FormField>

              <FormField
                label="Max Salary"
                error={errors.salaryMax}
              >
                <input
                  type="number"
                  {...register('salaryMax')}
                  className="w-full px-4 py-2 border rounded-lg focus-ring"
                />
              </FormField>
            </div>

            <FormField
              label="Application Platform"
              error={errors.platform}
              required
            >
              <select
                {...register('platform')}
                className="w-full px-4 py-2 border rounded-lg focus-ring"
              >
                <option value="LinkedIn">LinkedIn</option>
                <option value="Company Site">Company Site</option>
                <option value="Referral">Referral</option>
                <option value="Job Board">Job Board</option>
                <option value="Other">Other</option>
              </select>
            </FormField>

            <FormField
              label="Status"
              error={errors.status}
              required
            >
              <select
                {...register('status')}
                className="w-full px-4 py-2 border rounded-lg focus-ring"
              >
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </FormField>

            <FormField
              label="Applied Date"
              error={errors.appliedDate}
              required
            >
              <input
                type="date"
                {...register('appliedDate')}
                className="w-full px-4 py-2 border rounded-lg focus-ring"
              />
            </FormField>

            <FormField
              label="Interview Date"
              error={errors.interviewDate}
            >
              <input
                type="date"
                {...register('interviewDate')}
                className="w-full px-4 py-2 border rounded-lg focus-ring"
              />
            </FormField>

            <FormField
              label="Notes"
              error={errors.notes}
            >
              <textarea
                {...register('notes')}
                rows={4}
                className="w-full px-4 py-2 border rounded-lg focus-ring"
              />
            </FormField>
          </motion.div>

          <div className="flex gap-3 justify-end pt-4 border-t">
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Application'}
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  )
}

function FormField({ label, error, required, children }) {
  return (
    <motion.div
      className="space-y-1"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      animate={error ? { x: [0, -10, 10, -10, 10, 0] } : {}}
      transition={error ? { type: 'spring', stiffness: 600, damping: 30 } : {}}
    >
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            className="text-sm text-red-600"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            aria-live="polite"
          >
            {error.message}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
