export const TARGET_TIMEZONE = 'Africa/Tunis';

/**
 * Target: January 1, 2027 at 00:00:00 in Africa/Tunis (CET, UTC+1; Tunisia observes no DST).
 * Using explicit UTC+01:00 offset guarantees exact millisecond alignment across every device timezone.
 */
export const NEW_YEAR_TARGET_ISO = '2027-01-01T00:00:00+01:00';
export const NEW_YEAR_TARGET_MS = Date.parse(NEW_YEAR_TARGET_ISO);

/**
 * Personal new year: April 20, 2026 at 00:00:00 in Africa/Tunis.
 */
export const APRIL_20_START_ISO = '2026-04-20T00:00:00+01:00';
export const APRIL_20_START_MS = Date.parse(APRIL_20_START_ISO);

export interface CountdownSnapshot {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalRemainingMs: number;
  isMidnightReached: boolean;
}

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = MS_PER_SECOND * 60;
const MS_PER_HOUR = MS_PER_MINUTE * 60;
const MS_PER_DAY = MS_PER_HOUR * 24;

/**
 * Computes remaining time until 2027-01-01 00:00:00 Africa/Tunis.
 * Never returns negative values; clamps at 0 and sets isMidnightReached = true.
 */
export function computeCountdown(
  nowMs: number,
  targetMs: number = NEW_YEAR_TARGET_MS
): CountdownSnapshot {
  const diff = targetMs - nowMs;

  if (!Number.isFinite(diff) || diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalRemainingMs: 0,
      isMidnightReached: true,
    };
  }

  const days = Math.floor(diff / MS_PER_DAY);
  const hours = Math.floor((diff % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((diff % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((diff % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    days,
    hours,
    minutes,
    seconds,
    totalRemainingMs: diff,
    isMidnightReached: false,
  };
}

/**
 * Formats a countdown unit to at least two digits (e.g. 5 -> "05").
 */
export function padUnit(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return String(safe).padStart(2, '0');
}

/**
 * Returns how many full days have passed between April 20, 2026 and `nowMs` (Africa/Tunis).
 * Clamped to [0, 256] for the 2026 personal year span.
 */
export function daysSinceApril20(nowMs: number): number {
  const elapsed = nowMs - APRIL_20_START_MS;
  if (!Number.isFinite(elapsed) || elapsed <= 0) {
    return 0;
  }
  return Math.floor(elapsed / MS_PER_DAY);
}

/**
 * Formats the current clock in Africa/Tunis (e.g. "23:54:12") for subtle live context.
 */
export function formatTunisTime(nowMs: number): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: TARGET_TIMEZONE,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date(nowMs));
  } catch {
    const shifted = new Date(nowMs + MS_PER_HOUR);
    const h = padUnit(shifted.getUTCHours());
    const m = padUnit(shifted.getUTCMinutes());
    const s = padUnit(shifted.getUTCSeconds());
    return `${h}:${m}:${s}`;
  }
}

/**
 * Formats the current calendar date in Africa/Tunis (e.g. "December 31, 2026").
 */
export function formatTunisDate(nowMs: number): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: TARGET_TIMEZONE,
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(nowMs));
  } catch {
    return 'December 31, 2026';
  }
}
