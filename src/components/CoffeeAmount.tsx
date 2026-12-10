import React, { useState, useEffect, useRef } from 'react';
import {
  BrewingMethod,
  calculateWaterAmount,
  clampRatioWater,
  DEFAULT_COFFEE_AMOUNT,
  getEffectiveRatio,
  getRatioWater,
  MAX_RATIO_WATER,
  MIN_RATIO_WATER,
  RATIO_WATER_STEP,
} from '../models';
import { usePreferences } from '../context/PreferencesContext';

interface CoffeeAmountProps {
  method: BrewingMethod;
  className?: string;
  onAmountChange?: (coffee: number, water: number) => void;
}

const CoffeeAmount: React.FC<CoffeeAmountProps> = ({ 
  method, 
  className = '',
  onAmountChange
}) => {
  const { preferences, setCustomCoffeeAmount, setCustomRatio } = usePreferences();
  
  // Get saved coffee amount or use default
  const savedAmount = preferences.customCoffeeAmounts?.[method.id];
  const [coffeeAmount, setCoffeeAmount] = useState(savedAmount || DEFAULT_COFFEE_AMOUNT);

  // Ratio: the method's own ratio, or the user's custom ratio for this method
  const defaultRatioWater = getRatioWater(method.ratio);
  const ratio = getEffectiveRatio(method, preferences.customRatios);
  const ratioWater = getRatioWater(ratio);
  const isCustomRatio = ratioWater !== defaultRatioWater;
  // Text being typed in the ratio box, so partial input such as "15." is allowed
  const [ratioInput, setRatioInput] = useState(String(ratioWater));

  const [waterAmount, setWaterAmount] = useState(calculateWaterAmount(coffeeAmount, ratio));
  const [showFeedback, setShowFeedback] = useState(false);

  // Keep the ratio box in step with the saved ratio (e.g. after loading or reset)
  useEffect(() => {
    setRatioInput(String(ratioWater));
  }, [ratioWater]);
  
  // Reference to track previous values for animation
  const prevWaterAmountRef = useRef(waterAmount);
  
  // Recalculate water amount when coffee amount or ratio changes
  useEffect(() => {
    const calculatedWater = calculateWaterAmount(coffeeAmount, { coffee: 1, water: ratioWater });
    setWaterAmount(calculatedWater);
    
    // Notify parent component if amount changes
    if (onAmountChange) {
      onAmountChange(coffeeAmount, calculatedWater);
    }
    
    // Show feedback animation when values change
    if (calculatedWater !== prevWaterAmountRef.current) {
      setShowFeedback(true);
      const timer = setTimeout(() => setShowFeedback(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [coffeeAmount, ratioWater, onAmountChange]);
  
  // Update ref when water amount changes
  useEffect(() => {
    prevWaterAmountRef.current = waterAmount;
  }, [waterAmount]);
  
  // Save coffee amount to preferences when it changes
  useEffect(() => {
    if (coffeeAmount !== savedAmount) {
      setCustomCoffeeAmount(method.id, coffeeAmount);
    }
  }, [coffeeAmount, method.id, savedAmount, setCustomCoffeeAmount]);
  
  const handleIncrement = () => {
    setCoffeeAmount(prev => prev + 1);
  };
  
  const handleDecrement = () => {
    if (coffeeAmount > 1) {
      setCoffeeAmount(prev => prev - 1);
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      setCoffeeAmount(value);
    }
  };
  
  // Save a new ratio; going back to the method's own ratio removes the custom one
  const updateRatio = (water: number) => {
    const next = clampRatioWater(water);
    setCustomRatio(method.id, next === defaultRatioWater ? null : next);
    setRatioInput(String(next));
  };

  const handleRatioIncrement = () => updateRatio(ratioWater + RATIO_WATER_STEP);
  const handleRatioDecrement = () => updateRatio(ratioWater - RATIO_WATER_STEP);

  const handleRatioInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setRatioInput(text);
    const value = parseFloat(text);
    // Save straight away only when the value is already in range
    if (!isNaN(value) && value >= MIN_RATIO_WATER && value <= MAX_RATIO_WATER) {
      const next = clampRatioWater(value);
      setCustomRatio(method.id, next === defaultRatioWater ? null : next);
    }
  };

  // On leaving the box, bring out-of-range or empty input back to a valid ratio
  const handleRatioBlur = () => {
    const value = parseFloat(ratioInput);
    if (isNaN(value)) {
      setRatioInput(String(ratioWater));
    } else {
      updateRatio(value);
    }
  };

  const handleReset = () => {
    setCoffeeAmount(DEFAULT_COFFEE_AMOUNT);
    setCustomRatio(method.id, null);
  };

  const isDefault = coffeeAmount === DEFAULT_COFFEE_AMOUNT && !isCustomRatio;

  // Calculate adjustments for brew instructions: total water compared with the standard recipe
  const getAdjustmentRatio = () => {
    return waterAmount / calculateWaterAmount(DEFAULT_COFFEE_AMOUNT, method.ratio);
  };
  
  // Get brew instruction adjustments
  const getBrewInstructions = () => {
    const ratio = getAdjustmentRatio();
    
    // If ratio is close to 1, don't suggest any adjustments
    if (ratio > 0.95 && ratio < 1.05) {
      return "Using standard recipe amounts";
    }
    
    if (ratio > 1) {
      return `Pour more water in each step (${Math.round((ratio - 1) * 100)}% more)`;
    } else {
      return `Use less water in each step (${Math.round((1 - ratio) * 100)}% less)`;
    }
  };
  
  return (
    <div className={`coffee-amount-container ${className}`}>
      <h3 className="text-lg font-semibold mb-4 dark:text-white">Adjust Recipe</h3>
      
      <div className="grid grid-cols-2 gap-6">
        <div className="coffee-input">
          <label className="block text-sm text-gray-600 mb-2 dark:text-gray-400">
            Coffee (g)
          </label>
          <div className="flex items-center">
            <button 
              onClick={handleDecrement}
              className="px-3 py-1 bg-gray-200 text-gray-700 rounded-l hover:bg-gray-300 transition-colors dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              disabled={coffeeAmount <= 1}
              aria-label="Decrease coffee amount"
            >
              -
            </button>
            <input
              type="number"
              value={coffeeAmount}
              onChange={handleInputChange}
              min="1"
              className="w-16 text-center py-1 border-y border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
              aria-label="Coffee amount in grams"
            />
            <button 
              onClick={handleIncrement}
              className="px-3 py-1 bg-gray-200 text-gray-700 rounded-r hover:bg-gray-300 transition-colors dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
              aria-label="Increase coffee amount"
            >
              +
            </button>
          </div>
        </div>
        
        <div className="water-amount">
          <label className="block text-sm text-gray-600 mb-2 dark:text-gray-400">
            Water (ml)
          </label>
          <div className={`px-3 py-2 rounded border transition-all duration-300 ${
            showFeedback 
              ? 'bg-primary-50 border-primary-300 dark:bg-primary-900/30 dark:border-primary-700' 
              : 'bg-gray-100 border-gray-200 dark:bg-gray-800 dark:border-gray-700'
          } dark:text-white flex justify-between items-center`}>
            <span className={`transition-all ${showFeedback ? 'text-primary-600 dark:text-primary-400 font-medium' : ''}`}>
              {Math.round(waterAmount)}
            </span>
            
            {showFeedback && (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary-500 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </div>
        </div>
      </div>
      
      <div className="mt-4">
        <label
          htmlFor={`ratio-${method.id}`}
          className="block text-sm text-gray-600 mb-2 dark:text-gray-400"
        >
          Ratio (Coffee:Water)
        </label>
        <div className="flex items-center">
          <span className="mr-2 font-medium dark:text-white">1 :</span>
          <button
            onClick={handleRatioDecrement}
            className="px-3 py-1 bg-gray-200 text-gray-700 rounded-l hover:bg-gray-300 transition-colors dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            disabled={ratioWater <= MIN_RATIO_WATER}
            aria-label="Decrease water ratio"
          >
            -
          </button>
          <input
            id={`ratio-${method.id}`}
            type="number"
            value={ratioInput}
            onChange={handleRatioInputChange}
            onBlur={handleRatioBlur}
            min={MIN_RATIO_WATER}
            max={MAX_RATIO_WATER}
            step={RATIO_WATER_STEP}
            className="w-16 text-center py-1 border-y border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            aria-label="Grams of water per gram of coffee"
          />
          <button
            onClick={handleRatioIncrement}
            className="px-3 py-1 bg-gray-200 text-gray-700 rounded-r hover:bg-gray-300 transition-colors dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            disabled={ratioWater >= MAX_RATIO_WATER}
            aria-label="Increase water ratio"
          >
            +
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-1 dark:text-gray-400">
          {isCustomRatio
            ? `Custom ratio (recipe default is 1:${defaultRatioWater}). Lower is stronger, higher is lighter.`
            : `Recipe default. Choose between 1:${MIN_RATIO_WATER} and 1:${MAX_RATIO_WATER}.`}
        </p>
      </div>

      <div className="mt-4 space-y-2">
        <div className={`text-sm py-2 px-3 rounded-md transition-all duration-300 ${
          !isDefault 
            ? 'bg-primary-50 text-primary-800 border border-primary-100 dark:bg-primary-900/20 dark:text-primary-300 dark:border-primary-800/50' 
            : 'text-gray-500 dark:text-gray-400'
        }`}>
          <span className="font-medium">Brew Tip:</span> {getBrewInstructions()}
        </div>
        
        <div className="flex justify-end mt-2">
          <button 
            onClick={handleReset}
            className={`text-xs px-2 py-1 rounded ${
              !isDefault 
                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600' 
                : 'bg-gray-100 text-gray-400 cursor-default dark:bg-gray-800 dark:text-gray-500'
            }`}
            disabled={isDefault}
          >
            Reset to Default
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoffeeAmount; 