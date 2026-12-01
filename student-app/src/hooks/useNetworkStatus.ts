/**
 * useNetworkStatus.ts
 * Mobile-first hook monitoring online/offline network connectivity and connection changes.
 * Strict < 300 LOC Modular Architecture Policy compliant.
 */

import { useState, useEffect, useCallback } from "react";

export interface NetworkStatus {
  isOnline: boolean;
  isOffline: boolean;
  lastOnlineAt: number | null;
  effectiveType?: string;
}

export function useNetworkStatus(): NetworkStatus {
  const getInitialOnline = (): boolean => {
    if (typeof navigator !== "undefined" && typeof navigator.onLine === "boolean") {
      return navigator.onLine;
    }
    return true;
  };

  const [isOnline, setIsOnline] = useState<boolean>(getInitialOnline);
  const [lastOnlineAt, setLastOnlineAt] = useState<number | null>(() =>
    getInitialOnline() ? Date.now() : null
  );
  const [effectiveType, setEffectiveType] = useState<string | undefined>(() => {
    if (typeof navigator !== "undefined" && "connection" in navigator) {
      return (navigator as any).connection?.effectiveType;
    }
    return undefined;
  });

  const handleOnline = useCallback(() => {
    setIsOnline(true);
    setLastOnlineAt(Date.now());
  }, []);

  const handleOffline = useCallback(() => {
    setIsOnline(false);
  }, []);

  useEffect(() => {
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    const navConn = (navigator as any)?.connection;
    const handleConnChange = () => {
      if (navConn?.effectiveType) {
        setEffectiveType(navConn.effectiveType);
      }
    };

    if (navConn?.addEventListener) {
      navConn.addEventListener("change", handleConnChange);
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      if (navConn?.removeEventListener) {
        navConn.removeEventListener("change", handleConnChange);
      }
    };
  }, [handleOnline, handleOffline]);

  return {
    isOnline,
    isOffline: !isOnline,
    lastOnlineAt,
    effectiveType,
  };
}
