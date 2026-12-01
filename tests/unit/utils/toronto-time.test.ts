import {describe, expect, it} from 'vitest';
import {toTorontoIso} from '@/lib/utils/toronto-time';

describe('toTorontoIso', () => {
  it('converts UTC to Toronto standard time', () => {
    expect(toTorontoIso('2026-11-20T23:30:00.000Z')).toBe('2026-11-20T18:30:00-05:00');
  });

  it('uses the daylight-saving offset in summer', () => {
    expect(toTorontoIso('2026-08-20T13:00:00Z')).toBe('2026-08-20T09:00:00-04:00');
  });

  it('keeps the local year on New Year’s Eve evenings', () => {
    expect(toTorontoIso('2027-01-01T02:00:00Z')).toBe('2026-12-31T21:00:00-05:00');
  });

  it('returns the same instant', () => {
    const iso = '2027-03-14T07:30:00Z'; // DST starts that morning
    expect(Date.parse(toTorontoIso(iso))).toBe(Date.parse(iso));
  });
});
