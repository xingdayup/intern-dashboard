import { describe, it, expect } from 'vitest'
import { validateImportJSON } from './validation'

describe('validateImportJSON', () => {
  it('accepts valid JSON with all 4 keys', () => {
    const result = validateImportJSON(JSON.stringify({
      applications: [],
      learning: [],
      resumes: [],
      interviews: [],
    }))
    expect(result.success).toBe(true)
  })

  it('rejects non-JSON string', () => {
    const result = validateImportJSON('not json')
    expect(result.success).toBe(false)
    expect(result.error).toContain('JSON')
  })

  it('rejects missing keys', () => {
    const result = validateImportJSON(JSON.stringify({ applications: [] }))
    expect(result.success).toBe(false)
    expect(result.error).toContain('learning')
  })

  it('rejects non-array values', () => {
    const result = validateImportJSON(JSON.stringify({
      applications: 'not-array',
      learning: [],
      resumes: [],
      interviews: [],
    }))
    expect(result.success).toBe(false)
  })

  it('accepts data with actual content', () => {
    const result = validateImportJSON(JSON.stringify({
      applications: [{ id: 'app_1', company: 'Test' }],
      learning: [],
      resumes: [],
      interviews: [],
    }))
    expect(result.success).toBe(true)
  })
})
