import { describe, it, expect } from 'vitest'
import { toCSV, downloadCSV } from './csv'

describe('toCSV', () => {
  it('generates CSV with header row', () => {
    const rows = [{ name: '阿里', count: 3 }]
    const result = toCSV(rows, ['name', 'count'])
    expect(result).toContain('name,count')
    expect(result).toContain('阿里,3')
  })

  it('handles multiple rows', () => {
    const rows = [
      { a: '1', b: 'x' },
      { a: '2', b: 'y' },
    ]
    const result = toCSV(rows, ['a', 'b'])
    const lines = result.trim().split('\n')
    expect(lines).toHaveLength(3) // header + 2 rows
  })

  it('wraps values with commas in quotes', () => {
    const rows = [{ title: 'Go, Python基础' }]
    const result = toCSV(rows, ['title'])
    expect(result).toContain('"Go, Python基础"')
  })

  it('starts with BOM for Chinese compatibility', () => {
    const rows = [{ name: '测试' }]
    const result = toCSV(rows, ['name'])
    expect(result.charCodeAt(0)).toBe(0xFEFF)
  })
})

describe('downloadCSV', () => {
  it('triggers browser download', () => {
    // downloadCSV creates a Blob and clicks a link; verify no errors
    expect(() => downloadCSV('test', 'a,b\n1,2')).not.toThrow()
  })
})
