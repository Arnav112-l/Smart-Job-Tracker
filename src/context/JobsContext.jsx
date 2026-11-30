import { createContext, useContext, useReducer, useEffect } from 'react'

const JobsContext = createContext()

const initialState = {
  jobs: [],
  bookmarks: []
}

function jobsReducer(state, action) {
  switch (action.type) {
    case 'SET_JOBS':
      return { ...state, jobs: action.payload }
    
    case 'ADD_JOB':
      return { ...state, jobs: [...state.jobs, action.payload] }
    
    case 'UPDATE_JOB':
      return {
        ...state,
        jobs: state.jobs.map(job => 
          job.id === action.payload.id ? action.payload : job
        )
      }
    
    case 'DELETE_JOB':
      return {
        ...state,
        jobs: state.jobs.filter(job => job.id !== action.payload),
        bookmarks: state.bookmarks.filter(id => id !== action.payload)
      }
    
    case 'TOGGLE_BOOKMARK': {
      const isBookmarked = state.bookmarks.includes(action.payload)
      return {
        ...state,
        bookmarks: isBookmarked
          ? state.bookmarks.filter(id => id !== action.payload)
          : [...state.bookmarks, action.payload]
      }
    }
    
    case 'SET_BOOKMARKS':
      return { ...state, bookmarks: action.payload }
    
    default:
      return state
  }
}

export function JobsProvider({ children }) {
  const [state, dispatch] = useReducer(jobsReducer, initialState)

  // Load from localStorage on mount
  useEffect(() => {
    const savedJobs = localStorage.getItem('jobs')
    const savedBookmarks = localStorage.getItem('bookmarks')
    
    if (savedJobs) {
      dispatch({ type: 'SET_JOBS', payload: JSON.parse(savedJobs) })
    }
    if (savedBookmarks) {
      dispatch({ type: 'SET_BOOKMARKS', payload: JSON.parse(savedBookmarks) })
    }
  }, [])

  // Save to localStorage on changes
  useEffect(() => {
    localStorage.setItem('jobs', JSON.stringify(state.jobs))
  }, [state.jobs])

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks))
  }, [state.bookmarks])

  return (
    <JobsContext.Provider value={{ state, dispatch }}>
      {children}
    </JobsContext.Provider>
  )
}

export function useJobs() {
  const context = useContext(JobsContext)
  if (!context) {
    throw new Error('useJobs must be used within JobsProvider')
  }
  return context
}
