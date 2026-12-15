import { describe, it, expect } from 'vitest';
import { brewingMethods, kasuyaSwitchMethod } from '../brewingMethods';
import { calculateStepWaterAmount, calculateWaterAmount, validateWaterPortions } from '../../models';

describe('Tetsu Kasuya Switch hybrid recipe', () => {
  it('is listed with the built-in methods', () => {
    expect(brewingMethods).toContain(kasuyaSwitchMethod);
  });

  it('makes 280g from 20g of coffee', () => {
    expect(calculateWaterAmount(20, kasuyaSwitchMethod.ratio)).toBe(280);
  });

  it('pours 60g, 60g, then 160g at 20g', () => {
    const pours = kasuyaSwitchMethod.steps
      .filter(step => step.waterPortion)
      .map(step => calculateStepWaterAmount(step, 20, kasuyaSwitchMethod.ratio));
    expect(pours).toEqual([60, 60, 160]);
    expect(validateWaterPortions(kasuyaSwitchMethod.steps).isValid).toBe(true);
  });

  it('switches at 0:30, 1:15 and 1:45 and ends at 3:00', () => {
    const starts: number[] = [];
    let t = 0;
    for (const step of kasuyaSwitchMethod.steps) {
      starts.push(t);
      t += step.duration;
    }
    expect(starts[2]).toBe(30);
    expect(starts[4]).toBe(75);
    expect(starts[6]).toBe(105);
    expect(t).toBe(kasuyaSwitchMethod.totalTime);
  });
});
