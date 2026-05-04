import { useApplicationsContext } from '@/contexts/ApplicationsContext'
import type { Application, ApplicationFormData } from '@/types/application'
import { generateId } from '@/lib/id'

export function useApplications() {
  const { state, dispatch } = useApplicationsContext()

  const today = new Date().toISOString().slice(0, 10)

  const addApplication = (formData: ApplicationFormData) => {
    const now = new Date().toISOString().slice(0, 10)
    const app: Application = {
      ...formData,
      id: generateId('app'),
      createdAt: now,
      updatedAt: now,
    }
    dispatch({ type: 'ADD', payload: app })
  }

  const updateApplication = (app: Application) => {
    const updated = { ...app, updatedAt: today }
    dispatch({ type: 'UPDATE', payload: updated })
  }

  const deleteApplication = (id: string) => {
    dispatch({ type: 'DELETE', payload: id })
  }

  return {
    applications: state.applications,
    loading: state.loading,
    addApplication,
    updateApplication,
    deleteApplication,
  }
}
