// Centralized Local Storage access for the whole app.
// Keeping all reads/writes here means every page interacts with the same
// shape of data and we only need to change persistence logic in one place.

const STORAGE_KEY = 'aiman_knowledge_claims'

/** Read all claims from Local Storage. Returns [] if nothing is stored yet. */
export function getClaims() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (err) {
    console.error('Failed to read claims from storage:', err)
    return []
  }
}

/** Overwrite the full claims array in Local Storage. */
export function saveClaims(claims) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(claims))
    return true
  } catch (err) {
    console.error('Failed to save claims to storage:', err)
    return false
  }
}

/** Add a single new claim to the top of the list. */
export function addClaim(claim) {
  const claims = getClaims()
  const updated = [claim, ...claims]
  saveClaims(updated)
  return updated
}

/** Update an existing claim by id, merging in the given patch. */
export function updateClaim(id, patch) {
  const claims = getClaims()
  const updated = claims.map((c) => (c.id === id ? { ...c, ...patch } : c))
  saveClaims(updated)
  return updated
}

/** Remove a claim by id. */
export function deleteClaim(id) {
  const claims = getClaims()
  const updated = claims.filter((c) => c.id !== id)
  saveClaims(updated)
  return updated
}

/** Look up a single claim by id. */
export function getClaimById(id) {
  return getClaims().find((c) => c.id === id) || null
}

/** Generate a reasonably unique id without extra dependencies. */
export function generateId() {
  return `claim_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

export const STORAGE_KEY_NAME = STORAGE_KEY
