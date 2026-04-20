import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useJobs } from '../context/JobsContext'
import { usePipelineCounts } from '../hooks/usePipelineCounts'
import { useAnimatedCounter } from '../hooks/useAnimatedCounter'
import { PageWrapper } from '../components/ui/PageWrapper'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Briefcase, Calendar, CheckCircle, XCircle } from 'lucide-react'
import { format, startOfMonth } from 'date-fns'

function MetricCard({ title, value, icon: Icon, delay }) {
  const count = useAnimatedCounter(value)
  const rounded = useTransform(count, Math.round)

  return (
    <motion.div
      className="bg-white p-6 rounded-xl shadow-sm border"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: 'spring', stiffness: 200, damping: 20 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <motion.p className="text-3xl font-bold text-gray-900">
            {rounded}
          </motion.p>
        </div>
        <div className="p-3 bg-primary-100 rounded-lg">
          <Icon className="text-primary-600" size={24} />
        </div>
      </div>
    </motion.div>
  )
}

export function Dashboard() {
  const { state } = useJobs()
  const counts = usePipelineCounts(state.jobs)

  const totalApplications = state.jobs.length
  const activeInterviews = counts.Interviewing
  const offersReceived = counts.Offer
  const rejectionRate = totalApplications > 0 
    ? Math.round((counts.Rejected / totalApplications) * 100) 
    : 0

  // Pie chart data
  const pieData = [
    { name: 'Applied', value: counts.Applied, color: '#3b82f6' },
    { name: 'Interviewing', value: counts.Interviewing, color: '#eab308' },
    { name: 'Offer', value: counts.Offer, color: '#22c55e' },
    { name: 'Rejected', value: counts.Rejected, color: '#ef4444' }
  ].filter(item => item.value > 0)

  // Monthly applications bar chart
  const monthlyData = state.jobs.reduce((acc, job) => {
    const month = format(new Date(job.appliedDate), 'MMM yyyy')
    acc[month] = (acc[month] || 0) + 1
    return acc
  }, {})

  const barData = Object.entries(monthlyData).map(([month, count]) => ({
    month,
    count
  }))

  return (
    <PageWrapper>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your job search progress</p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Applications"
            value={totalApplications}
            icon={Briefcase}
            delay={0}
          />
          <MetricCard
            title="Active Interviews"
            value={activeInterviews}
            icon={Calendar}
            delay={0.1}
          />
          <MetricCard
            title="Offers Received"
            value={offersReceived}
            icon={CheckCircle}
            delay={0.2}
          />
          <MetricCard
            title="Rejection Rate"
            value={rejectionRate}
            icon={XCircle}
            delay={0.3}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pie Chart */}
          <motion.div
            className="bg-white p-6 rounded-xl shadow-sm border"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
          >
            <h3 className="text-lg font-semibold mb-4">Application Status Distribution</h3>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-400">
                No data available
              </div>
            )}
          </motion.div>

          {/* Bar Chart */}
          <motion.div
            className="bg-white p-6 rounded-xl shadow-sm border"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          >
            <h3 className="text-lg font-semibold mb-4">Monthly Application Volume</h3>
            {barData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-400">
                No data available
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  )
}
