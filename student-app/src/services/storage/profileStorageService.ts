/**
 * profileStorageService.ts
 * Modular offline caching service for Student Profile and Active User state.
 * Implements IndexedDB storage with seamless fallback to localStorage.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import { STORES, getFromStore, putIntoStore, deleteFromStore } from "./indexedDbCore";

export interface CachedProfileEntry {
  id: string; // uid
  profileData: any;
  updatedAt: number;
}

export interface CachedActiveUserEntry {
  id: string; // "active_user"
  userData: any;
  updatedAt: number;
}

const ACTIVE_USER_KEY = "active_user";
const LOCAL_STORAGE_ACTIVE_USER = "local_active_user";
const LOCAL_STORAGE_PROFILE_PREFIX = "studentProfile_";

/**
 * Saves student profile data to IndexedDB cache, with localStorage backup.
 */
export async function saveCachedProfile(uid: string, profileData: any): Promise<boolean> {
  if (!uid || !profileData) return false;

  const entry: CachedProfileEntry = {
    id: uid,
    profileData,
    updatedAt: Date.now(),
  };

  // 1. IndexedDB primary cache
  const success = await putIntoStore(STORES.USER_PROFILES, entry);

  // 2. Backward compatibility fallback in localStorage
  try {
    localStorage.setItem(`${LOCAL_STORAGE_PROFILE_PREFIX}${uid}`, JSON.stringify(profileData));
    localStorage.setItem("cherry_student_profile", JSON.stringify(profileData));
  } catch (err) {
    console.warn("[profileStorageService] LocalStorage backup error:", err);
  }

  return success;
}

/**
 * Retrieves student profile data from IndexedDB cache, with fallback to localStorage.
 */
export async function getCachedProfile(uid: string): Promise<any | null> {
  if (!uid) return null;

  try {
    // 1. Check IndexedDB first
    const cached = await getFromStore<CachedProfileEntry>(STORES.USER_PROFILES, uid);
    if (cached?.profileData) {
      return cached.profileData;
    }

    // 2. Fallback to localStorage if not found in IndexedDB (migration bridge)
    const rawLocal = localStorage.getItem(`${LOCAL_STORAGE_PROFILE_PREFIX}${uid}`);
    if (rawLocal) {
      const parsed = JSON.parse(rawLocal);
      // Asynchronously backfill into IndexedDB
      putIntoStore(STORES.USER_PROFILES, {
        id: uid,
        profileData: parsed,
        updatedAt: Date.now(),
      }).catch(() => {});
      return parsed;
    }
  } catch (err) {
    console.warn("[profileStorageService] Error reading cached profile:", err);
  }

  return null;
}

/**
 * Saves active user object (auth state) into IndexedDB cache.
 */
export async function saveCachedActiveUser(userData: any): Promise<boolean> {
  if (!userData) return false;

  const entry: CachedActiveUserEntry = {
    id: ACTIVE_USER_KEY,
    userData,
    updatedAt: Date.now(),
  };

  const success = await putIntoStore(STORES.USER_PROFILES, entry);

  try {
    localStorage.setItem(LOCAL_STORAGE_ACTIVE_USER, JSON.stringify(userData));
  } catch (err) {
    console.warn("[profileStorageService] LocalStorage active user save error:", err);
  }

  return success;
}

/**
 * Retrieves the currently active user from IndexedDB cache.
 */
export async function getCachedActiveUser(): Promise<any | null> {
  try {
    const cached = await getFromStore<CachedActiveUserEntry>(STORES.USER_PROFILES, ACTIVE_USER_KEY);
    if (cached?.userData) {
      return cached.userData;
    }

    // Fallback to localStorage
    const rawLocal = localStorage.getItem(LOCAL_STORAGE_ACTIVE_USER);
    if (rawLocal) {
      const parsed = JSON.parse(rawLocal);
      putIntoStore(STORES.USER_PROFILES, {
        id: ACTIVE_USER_KEY,
        userData: parsed,
        updatedAt: Date.now(),
      }).catch(() => {});
      return parsed;
    }
  } catch (err) {
    console.warn("[profileStorageService] Error reading active user:", err);
  }

  return null;
}

/**
 * Clears active user and profile from cache upon sign-out.
 */
export async function clearCachedUserData(uid?: string): Promise<void> {
  try {
    await deleteFromStore(STORES.USER_PROFILES, ACTIVE_USER_KEY);
    if (uid) {
      await deleteFromStore(STORES.USER_PROFILES, uid);
    }
  } catch (err) {
    console.warn("[profileStorageService] Error clearing user from IndexedDB:", err);
  }

  try {
    localStorage.removeItem(LOCAL_STORAGE_ACTIVE_USER);
    localStorage.removeItem("cherry_student_profile");
    if (uid) {
      localStorage.removeItem(`${LOCAL_STORAGE_PROFILE_PREFIX}${uid}`);
    }
  } catch (err) {
    console.warn("[profileStorageService] Error clearing localStorage user:", err);
  }
}
