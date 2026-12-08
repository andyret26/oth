import type { Cacheable, ICache } from "@auth0/auth0-react"

const AUTH0_CACHE_KEY_PREFIX = "@@auth0spajs@@"

export class Auth0SessionStorageCache implements ICache {
  set<T = Cacheable>(key: string, entry: T): void {
    const serializedEntry = JSON.stringify(entry)
    if (serializedEntry === undefined) {
      throw new Error("Auth0 cache entry could not be serialized")
    }

    window.sessionStorage.setItem(key, serializedEntry)
  }

  get<T = Cacheable>(key: string): T | undefined {
    const serializedEntry = window.sessionStorage.getItem(key)
    return serializedEntry === null
      ? undefined
      : (JSON.parse(serializedEntry) as T)
  }

  remove(key: string): void {
    window.sessionStorage.removeItem(key)
  }

  allKeys(): string[] {
    const keys: string[] = []
    for (let index = 0; index < window.sessionStorage.length; index += 1) {
      const key = window.sessionStorage.key(index)
      if (key?.startsWith(AUTH0_CACHE_KEY_PREFIX)) {
        keys.push(key)
      }
    }

    return keys
  }
}
