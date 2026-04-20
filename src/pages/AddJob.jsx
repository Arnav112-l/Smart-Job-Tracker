import { useNavigate } from 'react-router-dom'
import { useJobs } from '../context/JobsContext'
import { PageWrapper } from '../components/ui/PageWrapper'
import { JobForm } from '../features/jobs/JobForm'

export function AddJob() {
  const navigate = useNavigate()
  const { dispatch } = useJobs()

  const handleSubmit = (data) => {
    const newJob = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    dispatch({ type: 'ADD_JOB', payload: newJob })
    navigate('/jobs')
  }

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Add New Application</h1>
        <JobForm onSubmit={handleSubmit} onCancel={() => navigate('/jobs')} />
      </div>
    </PageWrapper>
  )
}
