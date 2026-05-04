import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react'
import type { LearningTask } from '@/types/learning'
import { loadAll, saveAll, initStorage } from '@/storage/service'
import { KEYS } from '@/storage/keys'

type LearningState = { tasks: LearningTask[]; loading: boolean }

type LearningAction =
  | { type: 'LOAD'; payload: LearningTask[] }
  | { type: 'ADD'; payload: LearningTask }
  | { type: 'UPDATE'; payload: LearningTask }
  | { type: 'DELETE'; payload: string }

function reducer(state: LearningState, action: LearningAction): LearningState {
  switch (action.type) {
    case 'LOAD':
      return { tasks: action.payload, loading: false }
    case 'ADD': {
      const newList = [...state.tasks, action.payload]
      saveAll(KEYS.learning, newList)
      return { ...state, tasks: newList }
    }
    case 'UPDATE': {
      const newList = state.tasks.map((t) => (t.id === action.payload.id ? action.payload : t))
      saveAll(KEYS.learning, newList)
      return { ...state, tasks: newList }
    }
    case 'DELETE': {
      const newList = state.tasks.filter((t) => t.id !== action.payload)
      saveAll(KEYS.learning, newList)
      return { ...state, tasks: newList }
    }
    default:
      return state
  }
}

type ContextValue = { state: LearningState; dispatch: React.Dispatch<LearningAction> }
const Ctx = createContext<ContextValue | null>(null)

export function LearningProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { tasks: [], loading: true })

  useEffect(() => {
    initStorage()
    const data = loadAll<LearningTask>(KEYS.learning)
    dispatch({ type: 'LOAD', payload: data })
  }, [])

  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLearningContext() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLearningContext must be used within LearningProvider')
  return ctx
}
