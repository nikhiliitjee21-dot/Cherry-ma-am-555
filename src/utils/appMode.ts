/**
 * appMode.ts
 * Deployment mode detector for Multi-Domain / Decoupled architectures.
 * Allows running Student App and Admin App independently under separate domains
 * (e.g. student.cherryai.com and admin.cherryai.com) while keeping unified mode
 * as the seamless zero-configuration default.
 */

export type AppDeploymentMode = "unified" | "student" | "admin";

/**
 * Returns the detected deployment mode based on env vars, subdomains, pathnames, or query params.
 */
export function getAppMode(): AppDeploymentMode {
  // 1. Explicit environment variable configured at build/deploy time
  const envMode = import.meta.env.VITE_APP_MODE;
  if (envMode === "admin" || envMode === "student" || envMode === "unified") {
    return envMode;
  }

  // 2. Client-side browser checks
  if (typeof window !== "undefined") {
    // A. Query parameter override (e.g. ?mode=admin or ?mode=student for testing or previewing)
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const queryMode = searchParams.get("mode");
      if (queryMode === "admin" || queryMode === "student" || queryMode === "unified") {
        return queryMode;
      }
    } catch (_) {}

    // B. Subdomain / Hostname detection
    const hostname = window.location.hostname.toLowerCase();
    if (hostname.startsWith("admin.") || hostname.includes("-admin.") || hostname.includes("admin-")) {
      return "admin";
    }
    if (
      hostname.startsWith("student.") ||
      hostname.startsWith("app.") ||
      hostname.includes("-student.") ||
      hostname.includes("student-")
    ) {
      return "student";
    }

    // C. Pathname detection (/admin or /admin/...)
    if (window.location.pathname.startsWith("/admin")) {
      return "admin";
    }
  }

  return "unified";
}

/**
 * Helper predicates
 */
export function isStandaloneAdmin(): boolean {
  return getAppMode() === "admin";
}

export function isStandaloneStudent(): boolean {
  return getAppMode() === "student";
}

export function isUnifiedMode(): boolean {
  return getAppMode() === "unified";
}
