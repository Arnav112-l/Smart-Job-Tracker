import { renderHook } from '@testing-library/react'
import { useFilteredJobs } from '../useFilteredJobs'
import { describe, it, expect } from 'vitest'

const mockJobs = [
  {
    id: '1',
    companyName: 'Google',
    jobRole: 'Frontend Developer',
    status: 'Applied',
    platform: 'LinkedIn',
    locationType: 'Remote',
    appliedDate: '2024-01-01',
    salaryMin: 100000,
    salaryMax: 150000,
  },
  {
    id: '2',
    companyName: 'Facebook',
    jobRole: 'Backend Developer',
    status: 'Interviewing',
    platform: 'Indeed',
    locationType: 'Onsite',
    appliedDate: '2024-01-15',
    salaryMin: 120000,
    salaryMax: 180000,
  },
  {
    id: '3',
    companyName: 'Amazon',
    jobRole: 'Full Stack Developer',
    status: 'Rejected',
    platform: 'LinkedIn',
    locationType: 'Hybrid',
    appliedDate: '2024-02-01',
    salaryMin: 90000,
    salaryMax: 140000,
  },
]

describe('useFilteredJobs', () => {
  it('should return all jobs when no filters applied', () => {
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, {}, '', null)
    )

    expect(result.current).toHaveLength(3)
  })

  it('should filter by search query (company name)', () => {
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, {}, 'google', null)
    )

    expect(result.current).toHaveLength(1)
    expect(result.current[0].companyName).toBe('Google')
  })

  it('should filter by search query (job role)', () => {
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, {}, 'backend', null)
    )

    expect(result.current).toHaveLength(1)
    expect(result.current[0].jobRole).toBe('Backend Developer')
  })

  it('should filter by status', () => {
    const filters = { status: ['Applied', 'Interviewing'] }
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, filters, '', null)
    )

    expect(result.current).toHaveLength(2)
    expect(result.current.every(job => 
      ['Applied', 'Interviewing'].includes(job.status)
    )).toBe(true)
  })

  it('should filter by platform', () => {
    const filters = { platform: ['LinkedIn'] }
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, filters, '', null)
    )

    expect(result.current).toHaveLength(2)
    expect(result.current.every(job => job.platform === 'LinkedIn')).toBe(true)
  })

  it('should filter by location type', () => {
    const filters = { locationType: ['Remote'] }
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, filters, '', null)
    )

    expect(result.current).toHaveLength(1)
    expect(result.current[0].locationType).toBe('Remote')
  })

  it('should sort by date ascending', () => {
    const sortBy = { field: 'appliedDate', direction: 'asc' }
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, {}, '', sortBy)
    )

    expect(result.current[0].appliedDate).toBe('2024-01-01')
    expect(result.current[2].appliedDate).toBe('2024-02-01')
  })

  it('should sort by date descending', () => {
    const sortBy = { field: 'appliedDate', direction: 'desc' }
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, {}, '', sortBy)
    )

    expect(result.current[0].appliedDate).toBe('2024-02-01')
    expect(result.current[2].appliedDate).toBe('2024-01-01')
  })

  it('should sort by salary ascending', () => {
    const sortBy = { field: 'salary', direction: 'asc' }
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, {}, '', sortBy)
    )

    expect(result.current[0].companyName).toBe('Amazon')
    expect(result.current[2].companyName).toBe('Facebook')
  })

  it('should sort by company name ascending', () => {
    const sortBy = { field: 'companyName', direction: 'asc' }
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, {}, '', sortBy)
    )

    expect(result.current[0].companyName).toBe('Amazon')
    expect(result.current[1].companyName).toBe('Facebook')
    expect(result.current[2].companyName).toBe('Google')
  })

  it('should apply multiple filters together', () => {
    const filters = {
      status: ['Applied', 'Interviewing'],
      platform: ['LinkedIn'],
    }
    const { result } = renderHook(() =>
      useFilteredJobs(mockJobs, filters, '', null)
    )

    expect(result.current).toHaveLength(1)
    expect(result.current[0].companyName).toBe('Google')
  })
})
