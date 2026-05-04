import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react'
import type { Resume } from '@/types/resume'
import { loadAll, saveAll, initStorage } from '@/storage/service'
import { KEYS } from '@/storage/keys'

type ResumesState = { resumes: Resume[]; loading: boolean }

type ResumesAction =
  | { type: 'LOAD'; payload: Resume[] }
  | { type: 'ADD'; payload: Resume }
  | { type: 'UPDATE'; payload: Resume }
  | { type: 'DELETE'; payload: string }
  | { type: 'SET_MAIN'; payload: string }

function reducer(state: ResumesState, action: ResumesAction): ResumesState {
  switch (action.type) {
    case 'LOAD':
      return { resumes: action.payload, loading: false }
    case 'ADD': {
      const newList = [...state.resumes, action.payload]
      saveAll(KEYS.resumes, newList)
      return { ...state, resumes: newList }
    }
    case 'UPDATE': {
      const newList = state.resumes.map((r) => (r.id === action.payload.id ? action.payload : r))
      saveAll(KEYS.resumes, newList)
      return { ...state, resumes: newList }
    }
    case 'DELETE': {
      const newList = state.resumes.filter((r) => r.id !== action.payload)
      saveAll(KEYS.resumes, newList)
      return { ...state, resumes: newList }
    }
    case 'SET_MAIN': {
      const newList = state.resumes.map((r) => ({
        ...r,
        isMain: r.id === action.payload,
      }))
      saveAll(KEYS.resumes, newList)
      return { ...state, resumes: newList }
    }
    default:
      return state
  }
}

type ContextValue = { state: ResumesState; dispatch: React.Dispatch<ResumesAction> }
const Ctx = createContext<ContextValue | null>(null)

export function ResumesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { resumes: [], loading: true })

  useEffect(() => {
    initStorage()
    const data = loadAll<Resume>(KEYS.resumes)
    dispatch({ type: 'LOAD', payload: data })
  }, [])

  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useResumesContext() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useResumesContext must be used within ResumesProvider')
  return ctx
}
