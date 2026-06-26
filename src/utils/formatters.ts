/**
 * Formatters
 * ==========
 * Shared formatting utilities for the AgentForge frontend.
 */

const MINUTE = 60;
const HOUR = 3600;
const DAY = 86400;
const WEEK = 604800;
const MONTH = 2592000; // 30 days

/**
 * Format a relative time string from a date or timestamp.
 *
 * @example
 * ```ts
 * formatRelativeTime(new Date(Date.now() - 120000)) // "2m ago"
 * formatRelativeTime("2025-06-25T10:00:00Z")        // "1d ago"
 * ```
 */
export function formatRelativeTime(date: Date | string | number): string {
  const now = Date.now();
  const then = date instanceof Date ? date.getTime() : new Date(date).getTime();
  const diffSeconds = Math.floor((now - then) / 1000);

  if (diffSeconds < 0) return "just now";
  if (diffSeconds < MINUTE) return `${diffSeconds}s ago`;
  if (diffSeconds < HOUR) return `${Math.floor(diffSeconds / MINUTE)}m ago`;
  if (diffSeconds < DAY) return `${Math.floor(diffSeconds / HOUR)}h ago`;
  if (diffSeconds < WEEK) return `${Math.floor(diffSeconds / DAY)}d ago`;
  if (diffSeconds < MONTH) return `${Math.floor(diffSeconds / WEEK)}w ago`;

  // Fall back to short date
  const d = new Date(then);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/**
 * Format a number of bytes to a human-readable string.
 *
 * @example
 * ```ts
 * formatBytes(1536)  // "1.5 KB"
 * formatBytes(1048576) // "1.0 MB"
 * ```
 */
export function formatBytes(bytes: number, decimals: number = 1): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(decimals)) + " " + units[i];
}

/**
 * Format a duration in seconds to a human-readable string.
 *
 * @example
 * ```ts
 * formatDuration(3661) // "1h 1m 1s"
 * ```
 */
export function formatDuration(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const parts: string[] = [];
  if (h > 0) parts.push(`${h}h`);
  if (m > 0) parts.push(`${m}m`);
  if (s > 0 || parts.length === 0) parts.push(`${s}s`);
  return parts.join(" ");
}
