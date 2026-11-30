import { renderHook, act } from '@testing-library/react'
import { JobsProvider, useJobs } from '../JobsContext'
import { describe, it, expect, beforeEach, vi } from 'vitest'

describe('JobsContext', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('should initialize with empty state', () => {
    const { result } = renderHook(() => useJobs(), {
      wrapper: JobsProvider,
    })

    expect(result.current.state.jobs).toEqual([])
    expect(result.current.state.bookmarks).toEqual([])
  })

  it('should add a job', () => {
    const { result } = renderHook(() => useJobs(), {
      wrapper: JobsProvider,
    })

    const newJob = {
      id: '1',
      companyName: 'Test Corp',
      jobRole: 'Developer',
      status: 'Applied',
    }

    act(() => {
      result.current.dispatch({ type: 'ADD_JOB', payload: newJob })
    })

    expect(result.current.state.jobs).toHaveLength(1)
    expect(result.current.state.jobs[0]).toEqual(newJob)
  })

  it('should update a job', () => {
    const { result } = renderHook(() => useJobs(), {
      wrapper: JobsProvider,
    })

    const job = {
      id: '1',
      companyName: 'Test Corp',
      jobRole: 'Developer',
      status: 'Applied',
    }

    act(() => {
      result.current.dispatch({ type: 'ADD_JOB', payload: job })
    })

    const updatedJob = { ...job, status: 'Interviewing' }

    act(() => {
      result.current.dispatch({ type: 'UPDATE_JOB', payload: updatedJob })
    })

    expect(result.current.state.jobs[0].status).toBe('Interviewing')
  })

  it('should delete a job', () => {
    const { result } = renderHook(() => useJobs(), {
      wrapper: JobsProvider,
    })

    const job = {
      id: '1',
      companyName: 'Test Corp',
      jobRole: 'Developer',
      status: 'Applied',
    }

    act(() => {
      result.current.dispatch({ type: 'ADD_JOB', payload: job })
    })

    act(() => {
      result.current.dispatch({ type: 'DELETE_JOB', payload: '1' })
    })

    expect(result.current.state.jobs).toHaveLength(0)
  })

  it('should toggle bookmark', () => {
    const { result } = renderHook(() => useJobs(), {
      wrapper: JobsProvider,
    })

    act(() => {
      result.current.dispatch({ type: 'TOGGLE_BOOKMARK', payload: '1' })
    })

    expect(result.current.state.bookmarks).toContain('1')

    act(() => {
      result.current.dispatch({ type: 'TOGGLE_BOOKMARK', payload: '1' })
    })

    expect(result.current.state.bookmarks).not.toContain('1')
  })

  it('should remove bookmark when job is deleted', () => {
    const { result } = renderHook(() => useJobs(), {
      wrapper: JobsProvider,
    })

    const job = {
      id: '1',
      companyName: 'Test Corp',
      jobRole: 'Developer',
      status: 'Applied',
    }

    act(() => {
      result.current.dispatch({ type: 'ADD_JOB', payload: job })
      result.current.dispatch({ type: 'TOGGLE_BOOKMARK', payload: '1' })
    })

    expect(result.current.state.bookmarks).toContain('1')

    act(() => {
      result.current.dispatch({ type: 'DELETE_JOB', payload: '1' })
    })

    expect(result.current.state.bookmarks).not.toContain('1')
  })

  it('should load data from localStorage on mount', () => {
    const savedJobs = [{ id: '1', companyName: 'Test Corp' }]
    const savedBookmarks = ['1']

    localStorage.getItem.mockImplementation((key) => {
      if (key === 'jobs') return JSON.stringify(savedJobs)
      if (key === 'bookmarks') return JSON.stringify(savedBookmarks)
      return null
    })

    const { result } = renderHook(() => useJobs(), {
      wrapper: JobsProvider,
    })

    expect(result.current.state.jobs).toEqual(savedJobs)
    expect(result.current.state.bookmarks).toEqual(savedBookmarks)
  })
})
