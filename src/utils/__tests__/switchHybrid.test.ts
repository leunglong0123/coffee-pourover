import { describe, it, expect } from 'vitest';
import { brewingMethods, switchHybridMethod } from '../brewingMethods';
import { calculateStepWaterAmount, calculateWaterAmount, validateWaterPortions } from '../../models';

describe('Hario Switch hybrid recipe', () => {
  it('is listed with the built-in methods', () => {
    expect(brewingMethods).toContain(switchHybridMethod);
  });

  it('makes 250g from 15g of coffee', () => {
    expect(Math.round(calculateWaterAmount(15, switchHybridMethod.ratio))).toBe(250);
  });

  it('pours 150g then 100g at 15g', () => {
    const pours = switchHybridMethod.steps
      .filter(step => step.waterPortion)
      .map(step => calculateStepWaterAmount(step, 15, switchHybridMethod.ratio));
    expect(pours).toEqual([150, 100]);
    expect(validateWaterPortions(switchHybridMethod.steps).isValid).toBe(true);
  });

  it('closes the switch at 1:00 and opens it at 2:00', () => {
    const starts: number[] = [];
    let t = 0;
    for (const step of switchHybridMethod.steps) {
      starts.push(t);
      t += step.duration;
    }
    expect(starts[2]).toBe(60);
    expect(starts[4]).toBe(120);
    expect(t).toBe(switchHybridMethod.totalTime);
  });
});
