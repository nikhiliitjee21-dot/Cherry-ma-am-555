import React, { useEffect } from "react";
import { useAppController } from "./hooks/app/useAppController";
import { AppShell } from "./components/layout/AppShell";
import { initBackgroundSync } from "./services/storage/backgroundSyncManager";

// Re-export utility for backward-compatibility
export { extractYoutubeId } from "./utils/youtubeUtils";

export default function App() {
  const app = useAppController();

  useEffect(() => {
    const cleanup = initBackgroundSync();
    return cleanup;
  }, []);

  return <AppShell app={app} />;
}
