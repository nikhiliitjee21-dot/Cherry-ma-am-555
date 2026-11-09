/**
 * apiConfig.ts
 * Centralized API and WebSocket URL resolver for standalone & multi-domain deployment.
 * Resolves API/WS endpoints against VITE_API_URL and VITE_WS_URL when configured,
 * with seamless fallback to same-origin relative URLs in local/unified development.
 */

/**
 * Returns the base HTTP/HTTPS URL for backend API requests.
 * E.g., "https://api.cherryai.com" or empty string "" for same-domain deployment.
 */
export function getApiBaseUrl(): string {
  const envUrl = import.meta.env.VITE_API_URL;
  if (!envUrl || typeof envUrl !== "string") {
    return "";
  }
  return envUrl.trim().replace(/\/+$/, "");
}

/**
 * Resolves an API endpoint path to a fully-qualified or relative URL.
 * Example:
 *   getApiUrl("/api/health") -> "https://api.cherryai.com/api/health" (if VITE_API_URL set)
 *   getApiUrl("/api/health") -> "/api/health" (if VITE_API_URL unset)
 */
export function getApiUrl(endpoint: string): string {
  const base = getApiBaseUrl();
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  if (!base) {
    return cleanEndpoint;
  }
  return `${base}${cleanEndpoint}`;
}

/**
 * Returns the base WebSocket URL (ws:// or wss://).
 * E.g., "wss://api.cherryai.com" or empty string "" for same-domain deployment.
 */
export function getWebSocketBaseUrl(): string {
  const envWsUrl = import.meta.env.VITE_WS_URL;
  if (!envWsUrl || typeof envWsUrl !== "string") {
    return "";
  }
  return envWsUrl.trim().replace(/\/+$/, "");
}

/**
 * Resolves a WebSocket path & query to the appropriate WebSocket server URL.
 * Example:
 *   getWebSocketUrl("/api/live?grade=10") -> "wss://api.cherryai.com/api/live?grade=10"
 *   getWebSocketUrl("/api/live?grade=10") -> "wss://localhost:3000/api/live?grade=10"
 */
export function getWebSocketUrl(pathWithQuery: string): string {
  const base = getWebSocketBaseUrl();
  const cleanPath = pathWithQuery.startsWith("/") ? pathWithQuery : `/${pathWithQuery}`;

  if (base) {
    return `${base}${cleanPath}`;
  }

  // Same-origin runtime resolution
  if (typeof window !== "undefined") {
    const wsProtocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const host = window.location.host;
    return `${wsProtocol}//${host}${cleanPath}`;
  }

  return `ws://localhost:3000${cleanPath}`;
}

/**
 * Production-ready fetch wrapper that automatically routes through getApiUrl()
 * and includes credentials when calling cross-origin backend APIs.
 */
export async function apiFetch(endpoint: string, init?: RequestInit): Promise<Response> {
  const resolvedUrl = getApiUrl(endpoint);
  const isCrossOrigin = getApiBaseUrl().length > 0;

  const defaultInit: RequestInit = isCrossOrigin
    ? { credentials: "include" as RequestCredentials }
    : {};

  return fetch(resolvedUrl, {
    ...defaultInit,
    ...init,
    headers: {
      ...defaultInit.headers,
      ...init?.headers,
    },
  });
}
