'use client'

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from 'react'
import { CVData, createEmptyCV, sampleCV } from './types'

interface CVState {
  cvList: CVData[]
  currentCV: CVData
  activeSection: string
}

type CVAction =
  | { type: 'LOAD_STATE'; payload: Partial<CVState> }
  | { type: 'SET_CURRENT_CV'; payload: CVData }
  | { type: 'UPDATE_CURRENT_CV'; payload: Partial<CVData> }
  | { type: 'SAVE_CV' }
  | { type: 'CREATE_CV' }
  | { type: 'DELETE_CV'; payload: string }
  | { type: 'SET_ACTIVE_SECTION'; payload: string }

interface CVContextType {
  state: CVState
  dispatch: React.Dispatch<CVAction>
  saveToLocal: () => void
}

const CVContext = createContext<CVContextType | null>(null)

const STORAGE_KEY = 'cv-generator-state'

function cvReducer(state: CVState, action: CVAction): CVState {
  switch (action.type) {
    case 'LOAD_STATE':
      return { ...state, ...action.payload }

    case 'SET_CURRENT_CV':
      return { ...state, currentCV: action.payload }

    case 'UPDATE_CURRENT_CV': {
      const updated: CVData = {
        ...state.currentCV,
        ...action.payload,
        updatedAt: new Date().toISOString(),
      }
      return { ...state, currentCV: updated }
    }

    case 'SAVE_CV': {
      const { currentCV, cvList } = state
      const exists = cvList.find((cv) => cv.id === currentCV.id)
      const newList = exists
        ? cvList.map((cv) => (cv.id === currentCV.id ? currentCV : cv))
        : [...cvList, currentCV]
      return { ...state, cvList: newList }
    }

    case 'CREATE_CV': {
      const newCV = createEmptyCV()
      return { ...state, currentCV: newCV, activeSection: 'personal' }
    }

    case 'DELETE_CV': {
      const filtered = state.cvList.filter((cv) => cv.id !== action.payload)
      return { ...state, cvList: filtered }
    }

    case 'SET_ACTIVE_SECTION':
      return { ...state, activeSection: action.payload }

    default:
      return state
  }
}

const initialState: CVState = {
  cvList: [sampleCV],
  currentCV: sampleCV,
  activeSection: 'personal',
}

export function CVProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cvReducer, initialState)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<CVState>
        dispatch({ type: 'LOAD_STATE', payload: parsed })
      }
    } catch {
      /* ignore */
    }
  }, [])

  const saveToLocal = useCallback(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ cvList: state.cvList, currentCV: state.currentCV })
      )
    } catch {
      /* ignore */
    }
  }, [state.cvList, state.currentCV])

  return (
    <CVContext.Provider value={{ state, dispatch, saveToLocal }}>
      {children}
    </CVContext.Provider>
  )
}

export function useCVContext() {
  const ctx = useContext(CVContext)
  if (!ctx) throw new Error('useCVContext doit être utilisé dans CVProvider')
  return ctx
}
