import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react'
import type { Interview } from '@/types/interview'
import { loadAll, saveAll, initStorage } from '@/storage/service'
import { KEYS } from '@/storage/keys'

type InterviewsState = { interviews: Interview[]; loading: boolean }

type InterviewsAction =
  | { type: 'LOAD'; payload: Interview[] }
  | { type: 'ADD'; payload: Interview }
  | { type: 'UPDATE'; payload: Interview }
  | { type: 'DELETE'; payload: string }

function reducer(state: InterviewsState, action: InterviewsAction): InterviewsState {
  switch (action.type) {
    case 'LOAD':
      return { interviews: action.payload, loading: false }
    case 'ADD': {
      const newList = [...state.interviews, action.payload]
      saveAll(KEYS.interviews, newList)
      return { ...state, interviews: newList }
    }
    case 'UPDATE': {
      const newList = state.interviews.map((i) => (i.id === action.payload.id ? action.payload : i))
      saveAll(KEYS.interviews, newList)
      return { ...state, interviews: newList }
    }
    case 'DELETE': {
      const newList = state.interviews.filter((i) => i.id !== action.payload)
      saveAll(KEYS.interviews, newList)
      return { ...state, interviews: newList }
    }
    default:
      return state
  }
}

type ContextValue = { state: InterviewsState; dispatch: React.Dispatch<InterviewsAction> }
const Ctx = createContext<ContextValue | null>(null)

export function InterviewsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { interviews: [], loading: true })

  useEffect(() => {
    initStorage()
    const data = loadAll<Interview>(KEYS.interviews)
    dispatch({ type: 'LOAD', payload: data })
  }, [])

  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useInterviewsContext() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useInterviewsContext must be used within InterviewsProvider')
  return ctx
}
