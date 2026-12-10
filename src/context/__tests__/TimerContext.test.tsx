import React, { ReactNode } from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { TimerProvider, useTimer } from '../TimerContext';
import { BrewingMethod } from '../../models';

// A small, predictable method: 10s + 20s + 30s = 60s total
const testMethod: BrewingMethod = {
  id: 'test-method',
  name: 'Test Method',
  icon: '☕',
  ratio: { coffee: 1, water: 15 },
  grindSize: 'medium',
  totalTime: 60,
  steps: [
    { id: 'step-1', description: 'Bloom', duration: 10, actionRequired: true, waterPortion: 0.2 },
    { id: 'step-2', description: 'Pour', duration: 20, actionRequired: true, waterPortion: 0.8 },
    { id: 'step-3', description: 'Drain', duration: 30, actionRequired: false },
  ],
};

const wrapper = ({ children }: { children: ReactNode }) => <TimerProvider>{children}</TimerProvider>;

const renderTimer = () => renderHook(() => useTimer(), { wrapper });

/**
 * Advance the fake clock (and Date.now) by the given number of seconds.
 * Time moves in 100ms ticks, each in its own act(), so React re-renders and
 * runs effects after every timer tick, as it does in the browser.
 */
const advance = (seconds: number) => {
  const ticks = Math.round(seconds * 10);
  for (let i = 0; i < ticks; i++) {
    act(() => {
      vi.advanceTimersByTime(100);
    });
  }
};

describe('TimerContext', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('initial state', () => {
    it('starts idle with no method or steps', () => {
      const { result } = renderTimer();

      expect(result.current.isRunning).toBe(false);
      expect(result.current.isPaused).toBe(false);
      expect(result.current.isCompleted).toBe(false);
      expect(result.current.currentTime).toBe(0);
      expect(result.current.totalTime).toBe(0);
      expect(result.current.brewingMethod).toBeNull();
      expect(result.current.currentStep).toBeNull();
      expect(result.current.nextStep).toBeNull();
      expect(result.current.progressPercent).toBe(0);
      expect(result.current.stepProgressPercent).toBe(0);
    });

    it('throws when useTimer is used outside a TimerProvider', () => {
      vi.spyOn(console, 'error').mockImplementation(() => {});
      expect(() => renderHook(() => useTimer())).toThrow(
        'useTimer must be used within a TimerProvider'
      );
    });
  });

  describe('startTimer', () => {
    it('sets the method, total time and first step', () => {
      const { result } = renderTimer();

      act(() => result.current.startTimer(testMethod));

      expect(result.current.isRunning).toBe(true);
      expect(result.current.isPaused).toBe(false);
      expect(result.current.brewingMethod).toBe(testMethod);
      expect(result.current.totalTime).toBe(60);
      expect(result.current.currentTime).toBe(0);
      expect(result.current.currentStep?.id).toBe('step-1');
      expect(result.current.nextStep?.id).toBe('step-2');
    });

    it('advances currentTime as real time passes', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));

      advance(5);

      expect(result.current.currentTime).toBeCloseTo(5, 1);
      expect(result.current.progressPercent).toBeCloseTo((5 / 60) * 100, 0);
    });

    it('persists running state to localStorage', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(1);

      const saved = JSON.parse(localStorage.getItem('timerState') || '{}');
      expect(saved.isRunning).toBe(true);
      expect(saved.methodId).toBe('test-method');
      expect(saved.totalTime).toBe(60);
    });
  });

  describe('step progression', () => {
    it('reports progress within the current step', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));

      advance(5);

      expect(result.current.currentStep?.id).toBe('step-1');
      expect(result.current.stepProgressPercent).toBeCloseTo(50, 0);
    });

    it('moves to the next step when a step duration elapses', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));

      advance(11);
      expect(result.current.currentStep?.id).toBe('step-2');
      expect(result.current.nextStep?.id).toBe('step-3');
      expect(result.current.stepEnteredTime).toBeGreaterThanOrEqual(10);

      advance(20);
      expect(result.current.currentStep?.id).toBe('step-3');
      expect(result.current.nextStep).toBeNull();
    });

    it('resets step progress when entering a new step', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));

      advance(15); // 5s into step 2 (20s long)

      expect(result.current.currentStep?.id).toBe('step-2');
      expect(result.current.stepProgressPercent).toBeGreaterThan(20);
      expect(result.current.stepProgressPercent).toBeLessThan(30);
    });
  });

  describe('completion', () => {
    it('stops and marks completed when total time is reached', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));

      advance(61);

      expect(result.current.isRunning).toBe(false);
      expect(result.current.isCompleted).toBe(true);
      expect(result.current.currentTime).toBeGreaterThanOrEqual(60);
    });

    it('completeTimer finishes immediately', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(3);

      act(() => result.current.completeTimer());

      expect(result.current.isRunning).toBe(false);
      expect(result.current.isCompleted).toBe(true);
      expect(result.current.currentTime).toBe(60);
      expect(result.current.progressPercent).toBe(100);
    });
  });

  describe('pause and resume', () => {
    it('does not advance time while paused', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(5);

      act(() => result.current.pauseTimer());
      const pausedAt = result.current.currentTime;
      expect(result.current.isPaused).toBe(true);

      advance(10);
      expect(result.current.currentTime).toBe(pausedAt);
    });

    it('continues from where it was paused after resume', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(5);

      act(() => result.current.pauseTimer());
      advance(10); // time spent paused must not count
      act(() => result.current.resumeTimer());
      advance(3);

      expect(result.current.isPaused).toBe(false);
      expect(result.current.isRunning).toBe(true);
      expect(result.current.currentTime).toBeCloseTo(8, 0);
    });

    it('ignores pause when the timer is not running', () => {
      const { result } = renderTimer();

      act(() => result.current.pauseTimer());

      expect(result.current.isPaused).toBe(false);
    });

    it('ignores resume when the timer is not paused', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(2);

      act(() => result.current.resumeTimer());

      expect(result.current.isPaused).toBe(false);
      expect(result.current.currentTime).toBeCloseTo(2, 1);
    });
  });

  describe('resetTimer', () => {
    it('returns to the idle state and clears saved state', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(5);
      expect(localStorage.getItem('timerState')).not.toBeNull();

      act(() => result.current.resetTimer());

      expect(result.current.isRunning).toBe(false);
      expect(result.current.isPaused).toBe(false);
      expect(result.current.isCompleted).toBe(false);
      expect(result.current.currentTime).toBe(0);
      expect(result.current.currentStep).toBeNull();
      expect(localStorage.getItem('timerState')).toBeNull();
    });

    it('stops the clock from advancing', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(5);
      act(() => result.current.resetTimer());

      advance(5);

      expect(result.current.currentTime).toBe(0);
    });
  });

  describe('skipToNextStep', () => {
    it('shows the next step without moving the master clock', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(5);
      const timeBeforeSkip = result.current.currentTime;

      act(() => result.current.skipToNextStep());

      expect(result.current.currentStep?.id).toBe('step-2');
      expect(result.current.nextStep?.id).toBe('step-3');
      expect(result.current.currentTime).toBe(timeBeforeSkip);
    });

    it('restarts step progress from the moment of the skip', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(5);

      act(() => result.current.skipToNextStep());

      expect(result.current.stepEnteredTime).toBeCloseTo(5, 0);
      expect(result.current.stepProgressPercent).toBeCloseTo(0, 0);

      advance(10); // half of step 2's 20s
      expect(result.current.currentStep?.id).toBe('step-2');
      expect(result.current.stepProgressPercent).toBeCloseTo(50, 0);
    });

    // KNOWN BUG: when the natural clock catches up to the skipped-to step
    // (here at 10s), getCurrentStep() clears manualStepIndex and the step then
    // ends at its *natural* end time (30s) instead of stepEnteredTime +
    // duration (25s). Between 25s and 30s the step shows 100% progress and
    // 0s remaining. dev-notes/timer.md describes the intended behaviour.
    // Change `it.fails` to `it` once this is fixed.
    it.fails('auto-advances a skipped-to step after its full duration', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(5);
      act(() => result.current.skipToNextStep()); // step 2 entered at ~5s

      advance(21); // step 2 (20s) finishes at ~25s, before its natural end at 30s

      expect(result.current.currentStep?.id).toBe('step-3');
    });

    it('stays on the skipped-to step while its own duration has not elapsed', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(5);
      act(() => result.current.skipToNextStep());

      advance(15); // ~20s: 15s into step 2

      expect(result.current.currentStep?.id).toBe('step-2');
      expect(result.current.stepProgressPercent).toBeCloseTo(75, 0);
    });

    it('supports skipping multiple steps', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(2);

      act(() => result.current.skipToNextStep());
      act(() => result.current.skipToNextStep());

      expect(result.current.currentStep?.id).toBe('step-3');
      expect(result.current.nextStep).toBeNull();
    });

    it('does nothing on the last step', () => {
      const { result } = renderTimer();
      act(() => result.current.startTimer(testMethod));
      advance(35); // naturally in step 3

      act(() => result.current.skipToNextStep());

      expect(result.current.currentStep?.id).toBe('step-3');
    });
  });

  describe('restoring from localStorage', () => {
    it('restores a paused timer with its elapsed time', async () => {
      localStorage.setItem(
        'timerState',
        JSON.stringify({
          isRunning: true,
          isPaused: true,
          currentTime: 12,
          totalTime: 60,
          startTime: Date.now() - 12000,
          pausedTime: Date.now(),
          methodId: 'v60',
        })
      );

      const { result } = renderTimer();
      await act(async () => {
        await vi.dynamicImportSettled();
      });

      expect(result.current.isRunning).toBe(true);
      expect(result.current.isPaused).toBe(true);
      expect(result.current.currentTime).toBe(12);
      expect(result.current.totalTime).toBe(60);
      expect(result.current.brewingMethod?.id).toBe('v60');
    });

    it('falls back to the idle state when saved data is corrupt', () => {
      vi.spyOn(console, 'error').mockImplementation(() => {});
      localStorage.setItem('timerState', '{not valid json');

      const { result } = renderTimer();

      expect(result.current.isRunning).toBe(false);
      expect(result.current.currentTime).toBe(0);
    });
  });
});
