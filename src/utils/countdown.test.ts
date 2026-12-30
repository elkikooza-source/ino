import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCountdown,
  padUnit,
  daysSinceApril20,
  NEW_YEAR_TARGET_MS,
  APRIL_20_START_MS,
} from './countdown';

test('NEW_YEAR_TARGET_MS equals January 1 2027 00:00:00 Africa/Tunis (2026-12-31T23:00:00Z)', () => {
  assert.equal(
    new Date(NEW_YEAR_TARGET_MS).toISOString(),
    '2026-12-31T23:00:00.000Z'
  );
});

test('computeCountdown calculates exact days, hours, minutes, seconds before midnight', () => {
  // 1 day, 2 hours, 3 minutes, 4 seconds before midnight Tunis
  const offset =
    1 * 86_400_000 + 2 * 3_600_000 + 3 * 60_000 + 4 * 1_000;
  const result = computeCountdown(NEW_YEAR_TARGET_MS - offset);

  assert.equal(result.days, 1);
  assert.equal(result.hours, 2);
  assert.equal(result.minutes, 3);
  assert.equal(result.seconds, 4);
  assert.equal(result.isMidnightReached, false);
});

test('computeCountdown handles exact 1 second before midnight', () => {
  const result = computeCountdown(NEW_YEAR_TARGET_MS - 1_000);
  assert.deepEqual(result, {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 1,
    totalRemainingMs: 1_000,
    isMidnightReached: false,
  });
});

test('computeCountdown triggers celebration at exact midnight without negatives', () => {
  const result = computeCountdown(NEW_YEAR_TARGET_MS);
  assert.deepEqual(result, {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalRemainingMs: 0,
    isMidnightReached: true,
  });
});

test('computeCountdown triggers celebration when opened after midnight', () => {
  const fiveHoursLater = NEW_YEAR_TARGET_MS + 5 * 3_600_000;
  const result = computeCountdown(fiveHoursLater);
  assert.equal(result.isMidnightReached, true);
  assert.equal(result.days, 0);
  assert.equal(result.hours, 0);
  assert.equal(result.minutes, 0);
  assert.equal(result.seconds, 0);
  assert.equal(result.totalRemainingMs, 0);
});

test('padUnit pads single digits cleanly and clamps negative values', () => {
  assert.equal(padUnit(0), '00');
  assert.equal(padUnit(7), '07');
  assert.equal(padUnit(42), '42');
  assert.equal(padUnit(-3), '00');
});

test('daysSinceApril20 computes elapsed days accurately', () => {
  assert.equal(daysSinceApril20(APRIL_20_START_MS - 1000), 0);
  assert.equal(daysSinceApril20(APRIL_20_START_MS + 10 * 86_400_000), 10);
  // Dec 31, 2026 00:00 Tunis is 255 days after April 20, 2026
  const dec31Ms = Date.parse('2026-12-31T00:00:00+01:00');
  assert.equal(daysSinceApril20(dec31Ms), 255);
});
