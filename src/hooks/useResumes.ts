import { useResumesContext } from '@/contexts/ResumesContext'
import type { Resume } from '@/types/resume'
import { generateId } from '@/lib/id'

type ResumeFormData = Omit<Resume, 'id'>

export function useResumes() {
  const { state, dispatch } = useResumesContext()

  const addResume = (formData: ResumeFormData) => {
    const resume: Resume = { ...formData, id: generateId('resume') }
    dispatch({ type: 'ADD', payload: resume })
  }

  const updateResume = (resume: Resume) => {
    dispatch({ type: 'UPDATE', payload: { ...resume, updatedDate: new Date().toISOString().slice(0, 10) } })
  }

  const deleteResume = (id: string) => {
    dispatch({ type: 'DELETE', payload: id })
  }

  const setMain = (id: string) => {
    dispatch({ type: 'SET_MAIN', payload: id })
  }

  return { resumes: state.resumes, loading: state.loading, addResume, updateResume, deleteResume, setMain }
}
