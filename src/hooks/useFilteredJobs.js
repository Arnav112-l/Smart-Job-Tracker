import { useMemo } from 'react'

export function useFilteredJobs(jobs, filters, searchQuery, sortBy) {
  return useMemo(() => {
    let filtered = [...jobs]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(job =>
        job.companyName.toLowerCase().includes(query) ||
        job.jobRole.toLowerCase().includes(query)
      )
    }

    // Status filter
    if (filters.status && filters.status.length > 0) {
      filtered = filtered.filter(job => filters.status.includes(job.status))
    }

    // Platform filter
    if (filters.platform && filters.platform.length > 0) {
      filtered = filtered.filter(job => filters.platform.includes(job.platform))
    }

    // Location type filter
    if (filters.locationType && filters.locationType.length > 0) {
      filtered = filtered.filter(job => filters.locationType.includes(job.locationType))
    }

    // Sorting
    if (sortBy) {
      filtered.sort((a, b) => {
        switch (sortBy.field) {
          case 'appliedDate':
            return sortBy.direction === 'asc'
              ? new Date(a.appliedDate) - new Date(b.appliedDate)
              : new Date(b.appliedDate) - new Date(a.appliedDate)
          
          case 'salary': {
            const salaryA = (a.salaryMin + a.salaryMax) / 2
            const salaryB = (b.salaryMin + b.salaryMax) / 2
            return sortBy.direction === 'asc' ? salaryA - salaryB : salaryB - salaryA
          }
          
          case 'companyName':
            return sortBy.direction === 'asc'
              ? a.companyName.localeCompare(b.companyName)
              : b.companyName.localeCompare(a.companyName)
          
          default:
            return 0
        }
      })
    }

    return filtered
  }, [jobs, filters, searchQuery, sortBy])
}
