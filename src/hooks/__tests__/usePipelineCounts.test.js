import { renderHook } from '@testing-library/react'
import { usePipelineCounts } from '../usePipelineCounts'
import { describe, it, expect } from 'vitest'

describe('usePipelineCounts', () => {
  it('should return zero counts for empty jobs array', () => {
    const { result } = renderHook(() => usePipelineCounts([]))

    expect(result.current).toEqual({
      Applied: 0,
      Interviewing: 0,
      Offer: 0,
      Rejected: 0,
    })
  })

  it('should count jobs by status', () => {
    const jobs = [
      { id: '1', status: 'Applied' },
      { id: '2', status: 'Applied' },
      { id: '3', status: 'Interviewing' },
      { id: '4', status: 'Offer' },
      { id: '5', status: 'Rejected' },
      { id: '6', status: 'Rejected' },
      { id: '7', status: 'Rejected' },
    ]

    const { result } = renderHook(() => usePipelineCounts(jobs))

    expect(result.current).toEqual({
      Applied: 2,
      Interviewing: 1,
      Offer: 1,
      Rejected: 3,
    })
  })

  it('should update counts when jobs change', () => {
    const initialJobs = [
      { id: '1', status: 'Applied' },
      { id: '2', status: 'Applied' },
    ]

    const { result, rerender } = renderHook(
      ({ jobs }) => usePipelineCounts(jobs),
      { initialProps: { jobs: initialJobs } }
    )

    expect(result.current.Applied).toBe(2)

    const updatedJobs = [
      { id: '1', status: 'Applied' },
      { id: '2', status: 'Interviewing' },
    ]

    rerender({ jobs: updatedJobs })

    expect(result.current.Applied).toBe(1)
    expect(result.current.Interviewing).toBe(1)
  })
})
