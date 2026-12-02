import { APP_CONFIG } from "./config.js";

/**
 * Dedicated Fetch API data module (Requirements H1, H2, H4).
 * Centralizes timeouts, HTTP error checking, JSON parsing, and mock submission.
 */

function buildUrl(endpointKey, queryParams = null) {
  const base = APP_CONFIG.ENDPOINTS[endpointKey];
  if (!base) {
    throw new Error(`Unknown API endpoint key: ${endpointKey}`);
  }
  if (!queryParams) {
    return base;
  }
  const url = new URL(base, window.location.href);
  Object.entries(queryParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });
  return url.toString();
}

export async function fetchResource(endpointKey, { simulateError = false, query = null } = {}) {
  if (simulateError) {
    throw new Error("Simulated network error while loading data from the server.");
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), APP_CONFIG.REQUEST_TIMEOUT_MS);

  try {
    const url = buildUrl(endpointKey, query);
    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`Server returned HTTP ${response.status} (${response.statusText || "Error"}).`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Request timed out. Please try again.");
    }
    throw error;
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Submits form data as JSON (Requirement H4).
 * In static mock mode (USE_MOCK_DATA: true), verifies payload serialization and
 * fetches the mock JSON response endpoint so local static servers never fail with HTTP 501.
 */
export async function submitJsonForm(endpointKey, payload, { simulateError = false } = {}) {
  if (simulateError) {
    throw new Error("Simulated server error (HTTP 503): could not save your message right now.");
  }

  const jsonBody = JSON.stringify(payload);
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), APP_CONFIG.REQUEST_TIMEOUT_MS);

  try {
    const url = buildUrl(endpointKey);
    const fetchOptions = APP_CONFIG.USE_MOCK_DATA
      ? {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal
        }
      : {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: jsonBody,
          signal: controller.signal
        };

    const response = await fetch(url, fetchOptions);
    if (!response.ok) {
      throw new Error(`Submission failed with HTTP ${response.status}.`);
    }

    const result = await response.json();
    return {
      ...result,
      echoedPayload: payload
    };
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Submission timed out. Please try again.");
    }
    throw error;
  } finally {
    window.clearTimeout(timer);
  }
}
