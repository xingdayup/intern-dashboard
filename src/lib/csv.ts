// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function toCSV(rows: any[], columns: string[]): string {
  const BOM = '﻿'
  const escape = (val: unknown): string => {
    const s = String(val ?? '')
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`
    }
    return s
  }

  const header = columns.join(',')
  const body = rows.map((row) => columns.map((col) => escape(row[col])).join(',')).join('\n')

  return BOM + header + '\n' + body
}

export function downloadCSV(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
