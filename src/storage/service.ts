import { KEYS } from './keys'

export function initStorage(): void {
  for (const key of Object.values(KEYS)) {
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify([]))
    }
  }
}

export function loadAll<T>(key: string): T[] {
  const raw = localStorage.getItem(key)
  if (!raw) return []
  try {
    return JSON.parse(raw) as T[]
  } catch {
    console.error(`[Storage] Corrupted data for key "${key}", resetting to empty`)
    localStorage.removeItem(key)
    return []
  }
}

export function saveAll<T>(key: string, data: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (e) {
    console.error(`[Storage] Failed to save key "${key}":`, e)
  }
}

export function clearAll(): void {
  for (const key of Object.values(KEYS)) {
    localStorage.removeItem(key)
  }
}

export function exportJSON(): string {
  const data: Record<string, unknown> = {}
  for (const [name, storageKey] of Object.entries(KEYS)) {
    data[name] = loadAll(storageKey)
  }
  return JSON.stringify(data, null, 2)
}

export function importJSON(json: string): { success: boolean; error?: string } {
  let parsed: unknown
  try {
    parsed = JSON.parse(json)
  } catch {
    return { success: false, error: '无效的 JSON 格式' }
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return { success: false, error: 'JSON 根节点必须是一个对象' }
  }

  const obj = parsed as Record<string, unknown>

  // Validate all keys are arrays before writing anything
  for (const [name] of Object.entries(KEYS)) {
    if (!(name in obj) || !Array.isArray(obj[name])) {
      return { success: false, error: `字段 "${name}" 缺失或不是数组` }
    }
  }

  // Snapshot before overwriting
  const snapshot: Record<string, string | null> = {}
  for (const storageKey of Object.values(KEYS)) {
    snapshot[storageKey] = localStorage.getItem(storageKey)
  }

  // Clear all, then write
  try {
    for (const storageKey of Object.values(KEYS)) {
      localStorage.removeItem(storageKey)
    }
    for (const [name, storageKey] of Object.entries(KEYS)) {
      localStorage.setItem(storageKey, JSON.stringify(obj[name]))
    }
    return { success: true }
  } catch (e) {
    // Rollback on failure
    console.error('[Storage] Import failed, rolling back:', e)
    for (const storageKey of Object.values(KEYS)) {
      const prev = snapshot[storageKey]
      if (prev !== null) {
        localStorage.setItem(storageKey, prev)
      } else {
        localStorage.removeItem(storageKey)
      }
    }
    return { success: false, error: '写入数据失败，已回滚' }
  }
}
