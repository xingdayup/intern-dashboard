import { describe, it, expect, beforeEach, vi } from 'vitest'
import { initStorage, loadAll, saveAll, clearAll, importJSON } from './service'
import { KEYS } from './keys'

describe('storage service', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('initStorage', () => {
    it('creates empty arrays for all keys on first visit', () => {
      initStorage()

      expect(JSON.parse(localStorage.getItem(KEYS.applications)!)).toEqual([])
    })

    it('does not overwrite existing data', () => {
      const existing = [{ id: 'app_1', company: 'TestCo' }]
      localStorage.setItem(KEYS.applications, JSON.stringify(existing))

      initStorage()

      expect(JSON.parse(localStorage.getItem(KEYS.applications)!)).toEqual(existing)
    })
  })

  describe('loadAll', () => {
    it('returns parsed array from localStorage', () => {
      const data = [{ id: 'app_1' }, { id: 'app_2' }]
      localStorage.setItem(KEYS.applications, JSON.stringify(data))

      const result = loadAll<{ id: string }>(KEYS.applications)

      expect(result).toEqual(data)
    })

    it('returns empty array when key does not exist', () => {
      const result = loadAll<{ id: string }>(KEYS.applications)

      expect(result).toEqual([])
    })
  })

  describe('saveAll', () => {
    it('writes serialized array to localStorage', () => {
      const data = [{ id: 'app_1', company: 'TestCo' }]

      saveAll(KEYS.applications, data)

      const stored = localStorage.getItem(KEYS.applications)
      expect(JSON.parse(stored!)).toEqual(data)
    })

    it('overwrites existing data', () => {
      localStorage.setItem(KEYS.applications, JSON.stringify([{ id: 'old' }]))
      const data = [{ id: 'new' }]

      saveAll(KEYS.applications, data)

      expect(JSON.parse(localStorage.getItem(KEYS.applications)!)).toEqual(data)
    })
  })

  describe('loadAll resilience', () => {
    it('returns empty array on corrupted JSON', () => {
      localStorage.setItem(KEYS.applications, '{not valid')
      const result = loadAll(KEYS.applications)
      expect(result).toEqual([])
    })

    it('clears corrupted key so app can recover', () => {
      localStorage.setItem(KEYS.applications, '{broken')
      loadAll(KEYS.applications)
      expect(localStorage.getItem(KEYS.applications)).toBeNull()
    })
  })

  describe('saveAll resilience', () => {
    it('does not throw when quota would be exceeded', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      // jsdom localStorage.setItem can't be spied; mock the Storage prototype
      const orig = Storage.prototype.setItem
      Storage.prototype.setItem = vi.fn(() => { throw new Error('QuotaExceededError') })

      expect(() => saveAll(KEYS.applications, [{ id: '1' }])).not.toThrow()
      expect(consoleSpy).toHaveBeenCalled()

      Storage.prototype.setItem = orig
      consoleSpy.mockRestore()
    })
  })

  describe('importJSON atomicity', () => {
    it('clears old keys not present in import data', () => {
      localStorage.setItem(KEYS.interviews, JSON.stringify([{ id: 'old' }]))

      const json = JSON.stringify({
        applications: [{ id: 'app_1' }],
        learning: [],
        resumes: [],
        interviews: [],
      })
      importJSON(json)

      expect(JSON.parse(localStorage.getItem(KEYS.interviews)!)).toEqual([])
    })

    it('writes all keys from valid import', () => {
      const json = JSON.stringify({
        applications: [{ id: 'app_1' }],
        learning: [{ id: 'learn_1' }],
        resumes: [],
        interviews: [],
      })
      const result = importJSON(json)
      expect(result.success).toBe(true)
      expect(JSON.parse(localStorage.getItem(KEYS.applications)!).length).toBe(1)
      expect(JSON.parse(localStorage.getItem(KEYS.learning)!).length).toBe(1)
    })
  })

  describe('clearAll', () => {
    it('removes all jobtracker keys from localStorage', () => {
      localStorage.setItem(KEYS.applications, JSON.stringify([{ id: '1' }]))
      localStorage.setItem(KEYS.learning, JSON.stringify([{ id: '2' }]))
      localStorage.setItem('other-key', 'should-remain')

      clearAll()

      expect(localStorage.getItem(KEYS.applications)).toBeNull()
      expect(localStorage.getItem(KEYS.learning)).toBeNull()
      expect(localStorage.getItem('other-key')).toBe('should-remain')
    })
  })
})
