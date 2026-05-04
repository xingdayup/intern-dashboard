import { useInterviewsContext } from '@/contexts/InterviewsContext'
import type { Interview } from '@/types/interview'
import { generateId } from '@/lib/id'

type InterviewFormData = Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>

export function useInterviews() {
  const { state, dispatch } = useInterviewsContext()

  const today = new Date().toISOString().slice(0, 10)

  const addInterview = (formData: InterviewFormData) => {
    const now = new Date().toISOString().slice(0, 10)
    const interview: Interview = { ...formData, id: generateId('interview'), createdAt: now, updatedAt: now }
    dispatch({ type: 'ADD', payload: interview })
  }

  const updateInterview = (interview: Interview) => {
    dispatch({ type: 'UPDATE', payload: { ...interview, updatedAt: today } })
  }

  const deleteInterview = (id: string) => {
    dispatch({ type: 'DELETE', payload: id })
  }

  return { interviews: state.interviews, loading: state.loading, addInterview, updateInterview, deleteInterview }
}
