import { useNavigate, useParams } from 'react-router-dom'
import { useJobs } from '../context/JobsContext'
import { PageWrapper } from '../components/ui/PageWrapper'
import { JobForm } from '../features/jobs/JobForm'

export function EditJob() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useJobs()

  const job = state.jobs.find(j => j.id === id)

  if (!job) {
    return (
      <PageWrapper>
        <div className="text-center py-12">
          <p className="text-gray-500">Job application not found</p>
        </div>
      </PageWrapper>
    )
  }

  const handleSubmit = (data) => {
    dispatch({ 
      type: 'UPDATE_JOB', 
      payload: { ...data, id, createdAt: job.createdAt } 
    })
    navigate('/jobs')
  }

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Edit Application</h1>
        <JobForm 
          initialData={job}
          onSubmit={handleSubmit} 
          onCancel={() => navigate('/jobs')} 
        />
      </div>
    </PageWrapper>
  )
}
