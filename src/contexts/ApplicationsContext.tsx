import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react'
import type { Application } from '@/types/application'
import { loadAll, saveAll, initStorage } from '@/storage/service'
import { KEYS } from '@/storage/keys'

// --- State & Actions ---

type ApplicationState = {
  applications: Application[]
  loading: boolean
}

type ApplicationAction =
  | { type: 'LOAD'; payload: Application[] }
  | { type: 'ADD'; payload: Application }
  | { type: 'UPDATE'; payload: Application }
  | { type: 'DELETE'; payload: string }

function reducer(state: ApplicationState, action: ApplicationAction): ApplicationState {
  switch (action.type) {
    case 'LOAD':
      return { applications: action.payload, loading: false }
    case 'ADD': {
      const newList = [...state.applications, action.payload]
      saveAll(KEYS.applications, newList)
      return { ...state, applications: newList }
    }
    case 'UPDATE': {
      const newList = state.applications.map((a) =>
        a.id === action.payload.id ? action.payload : a
      )
      saveAll(KEYS.applications, newList)
      return { ...state, applications: newList }
    }
    case 'DELETE': {
      const newList = state.applications.filter((a) => a.id !== action.payload)
      saveAll(KEYS.applications, newList)
      return { ...state, applications: newList }
    }
    default:
      return state
  }
}

// --- Context ---

type ContextValue = {
  state: ApplicationState
  dispatch: React.Dispatch<ApplicationAction>
}

const Ctx = createContext<ContextValue | null>(null)

export function ApplicationsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    applications: [],
    loading: true,
  })

  useEffect(() => {
    initStorage()
    const data = loadAll<Application>(KEYS.applications)
    dispatch({ type: 'LOAD', payload: data })
  }, [])

  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApplicationsContext() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApplicationsContext must be used within ApplicationsProvider')
  return ctx
}
