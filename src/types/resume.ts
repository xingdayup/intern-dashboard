import type { Direction } from './common'

export interface Resume {
  id: string
  name: string
  direction: Direction
  filePath: string
  updatedDate: string
  mainProjects: string[]
  description: string
  isMain: boolean
}
