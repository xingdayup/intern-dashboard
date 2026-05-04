import { useLearningContext } from '@/contexts/LearningContext'
import type { LearningTask } from '@/types/learning'
import { generateId } from '@/lib/id'

type LearningFormData = Omit<LearningTask, 'id' | 'createdAt' | 'updatedAt'>

export function useLearning() {
  const { state, dispatch } = useLearningContext()

  const today = new Date().toISOString().slice(0, 10)

  const addTask = (formData: LearningFormData) => {
    const now = new Date().toISOString().slice(0, 10)
    const task: LearningTask = { ...formData, id: generateId('learn'), createdAt: now, updatedAt: now }
    dispatch({ type: 'ADD', payload: task })
  }

  const updateTask = (task: LearningTask) => {
    dispatch({ type: 'UPDATE', payload: { ...task, updatedAt: today } })
  }

  const deleteTask = (id: string) => {
    dispatch({ type: 'DELETE', payload: id })
  }

  return { tasks: state.tasks, loading: state.loading, addTask, updateTask, deleteTask }
}
