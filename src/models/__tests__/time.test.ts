import { describe, it, expect } from 'vitest';
import { formatTime } from '..';

describe('formatTime', () => {
  it('formats whole seconds as m:ss', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(5)).toBe('0:05');
    expect(formatTime(59)).toBe('0:59');
    expect(formatTime(60)).toBe('1:00');
    expect(formatTime(185)).toBe('3:05');
  });

  it('rounds fractional seconds to the nearest second', () => {
    expect(formatTime(4.4)).toBe('0:04');
    expect(formatTime(4.6)).toBe('0:05');
    expect(formatTime(59.6)).toBe('1:00');
  });
});
