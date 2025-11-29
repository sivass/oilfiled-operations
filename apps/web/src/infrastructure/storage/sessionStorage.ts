import type { UserEntity } from '@/domain/user/entities/UserEntity'

export interface PersistedSession {
  token: string
  user: UserEntity
}

const STORAGE_KEY = 'oilfield:user-session'

export const sessionStorageService = {
  save(session: PersistedSession) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  },
  load(): PersistedSession | null {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as PersistedSession) : null
  },
  clear() {
    localStorage.removeItem(STORAGE_KEY)
  },
}

