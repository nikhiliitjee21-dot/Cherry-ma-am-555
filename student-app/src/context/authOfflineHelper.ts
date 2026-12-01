/**
 * authOfflineHelper.ts
 * Modular offline hydration & persistence bridge between AuthContext and IndexedDB.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import {
  saveCachedProfile,
  getCachedProfile,
  saveCachedActiveUser,
  getCachedActiveUser,
  clearCachedUserData,
} from "../services/storage/profileStorageService";
import { StudentDetails } from "./authContextTypes";

/**
 * Loads cached active user and profile synchronously or asynchronously from IndexedDB.
 */
export async function loadCachedAuthState(): Promise<{
  cachedUser: any | null;
  cachedProfile: StudentDetails | null;
}> {
  try {
    const cachedUser = await getCachedActiveUser();
    let cachedProfile: StudentDetails | null = null;
    if (cachedUser?.uid) {
      cachedProfile = await getCachedProfile(cachedUser.uid);
    }
    return { cachedUser, cachedProfile };
  } catch (err) {
    console.warn("[authOfflineHelper] Error loading auth state from IndexedDB:", err);
    return { cachedUser: null, cachedProfile: null };
  }
}

/**
 * Persists student profile data and optional user session into IndexedDB cache.
 */
export async function persistUserProfileToCache(
  uid: string,
  profileData: StudentDetails,
  activeUser?: any
): Promise<void> {
  try {
    if (uid && profileData) {
      await saveCachedProfile(uid, profileData);
    }
    if (activeUser) {
      await saveCachedActiveUser(activeUser);
    }
  } catch (err) {
    console.warn("[authOfflineHelper] Error persisting profile to IndexedDB:", err);
  }
}

/**
 * Clears user authentication state and cached profile from IndexedDB on logout.
 */
export async function clearCachedAuthState(uid?: string): Promise<void> {
  try {
    await clearCachedUserData(uid);
  } catch (err) {
    console.warn("[authOfflineHelper] Error clearing auth state from IndexedDB:", err);
  }
}
