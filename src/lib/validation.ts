const REQUIRED_KEYS = ['applications', 'learning', 'resumes', 'interviews'] as const

export function validateImportJSON(json: string): { success: boolean; error?: string } {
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
  for (const key of REQUIRED_KEYS) {
    if (!(key in obj)) {
      return { success: false, error: `缺少必要字段: ${key}` }
    }
    if (!Array.isArray(obj[key])) {
      return { success: false, error: `字段 ${key} 必须是数组` }
    }
  }

  return { success: true }
}
