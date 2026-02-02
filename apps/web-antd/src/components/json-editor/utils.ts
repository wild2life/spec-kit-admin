/**
 * JSON Editor Utility Functions
 */

export type JsonValue = null | object | string | undefined;

/**
 * Type guard to check if a value is a valid JsonValue
 */
function isJsonValue(value: unknown): value is JsonValue {
  return (
    value === null ||
    value === undefined ||
    typeof value === 'string' ||
    typeof value === 'object'
  );
}

/**
 * Convert unknown to JsonValue safely
 */
function toJsonValue(value: unknown): JsonValue {
  if (isJsonValue(value)) {
    return value;
  }
  return String(value);
}

/**
 * Estimate the size of a JSON value in bytes
 */
export function estimateDataSize(value: JsonValue | unknown): number {
  const jsonValue = isJsonValue(value) ? value : toJsonValue(value);
  if (jsonValue === null || jsonValue === undefined) {
    return 0;
  }
  if (typeof jsonValue === 'string') {
    return jsonValue.length;
  }
  try {
    return JSON.stringify(jsonValue).length;
  } catch {
    return String(jsonValue).length;
  }
}

/**
 * Check if data is large (threshold: 100KB)
 */
const LARGE_DATA_THRESHOLD = 100 * 1024;

export function isLargeData(value: JsonValue | unknown): boolean {
  return estimateDataSize(value) > LARGE_DATA_THRESHOLD;
}

/**
 * Convert any value to JSON string
 */
export function valueToJsonString(value: JsonValue | unknown): string {
  const jsonValue = isJsonValue(value) ? value : toJsonValue(value);
  if (jsonValue === null || jsonValue === undefined) {
    return '';
  }
  if (typeof jsonValue === 'string') {
    return jsonValue;
  }
  try {
    return JSON.stringify(jsonValue, null, 2);
  } catch {
    return String(jsonValue);
  }
}

/**
 * Compare two JSON values for equality
 */
export function jsonValuesEqual(
  a: JsonValue | unknown,
  b: JsonValue | unknown,
): boolean {
  try {
    const stringA = valueToJsonString(a);
    const stringB = valueToJsonString(b);
    if (stringA === stringB) return true;

    // Try to normalize and compare
    const parsedA = stringA ? JSON.parse(stringA) : null;
    const parsedB = stringB ? JSON.parse(stringB) : null;
    return JSON.stringify(parsedA) === JSON.stringify(parsedB);
  } catch {
    return valueToJsonString(a) === valueToJsonString(b);
  }
}

/**
 * Parse JSON value, handling both string and object inputs
 */
export function parseJsonValue(value: JsonValue | unknown): unknown {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  }
  return value;
}

/**
 * Safely stringify JSON value
 */
export function stringifyJsonValue(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }
  if (typeof value === 'string') {
    return value;
  }
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

/**
 * Defer function execution using requestIdleCallback with fallback
 */
export function deferExecution(callback: () => void, timeout = 1000): void {
  if (typeof requestIdleCallback === 'undefined') {
    // Fallback for browsers without requestIdleCallback
    setTimeout(callback, 0);
  } else {
    requestIdleCallback(callback, { timeout });
  }
}

/**
 * Check if fullscreen API is available
 */
export function canUseFullscreen(): boolean {
  return typeof document !== 'undefined' && document.fullscreenEnabled;
}
