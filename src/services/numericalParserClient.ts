/**
 * numericalParserClient.ts
 * Client service to communicate with /api/parse-physics-problem endpoint.
 * Strict < 80 LOC.
 */
import {
  ParseNumericalRequest,
  ParseNumericalResponse,
  ParsedNumericalResult,
} from "../types/numericalParserTypes";
import { apiFetch } from "../utils/apiConfig";

export async function parsePhysicsProblemAPI(
  req: ParseNumericalRequest
): Promise<ParsedNumericalResult> {
  const response = await apiFetch("/api/parse-physics-problem", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(req),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error ${response.status}`);
  }

  const resJson: ParseNumericalResponse = await response.json();
  if (!resJson.success || !resJson.data) {
    throw new Error(resJson.message || "Failed to parse physics numerical");
  }

  return resJson.data;
}
