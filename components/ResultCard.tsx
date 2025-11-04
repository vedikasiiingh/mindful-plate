'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DietResult } from '@/lib/calculateDiet';

interface ResultCardProps {
  result: DietResult;
  userName: string;
}

export default function ResultCard({ result, userName }: ResultCardProps) {
  const totalMealCalories = result.mealPlan.breakfast.calories + 
                           result.mealPlan.lunch.calories + 
                           result.mealPlan.dinner.calories + 
                           result.mealPlan.snacks.calories;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-8 border-b border-gray-200 pb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Your Personalized Diet Plan
        </h2>
        <p className="text-base text-gray-600">{userName}, here are your recommendations based on your health goals and lifestyle</p>
      </div>

      {/* Macro Targets */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Daily Nutrient Targets</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {([
            { key: 'protein', label: 'Protein', color: 'bg-pink-accent' },
            { key: 'carbs', label: 'Carbs', color: 'bg-pink-primary' },
            { key: 'fats', label: 'Fats', color: 'bg-gray-800' },
          ] as any).map((m: any) => {
            const target = (result.macros.target as any)[m.key];
            const actual = (result.macros.actual as any)[m.key];
            const pct = Math.min(100, Math.round((actual / target) * 100));
            return (
              <div key={m.key} className="bg-white rounded-xl border p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">{m.label}</span>
                  <span className="text-sm text-gray-600">{actual}g / {target}g</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded">
                  <div className={`${m.color} h-2 rounded`} style={{ width: `${pct}%` }} />
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  {result.macros.metTargets[m.key as 'protein' | 'carbs' | 'fats'] ? 'On target' : 'Adjust intake'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* BMI Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-pink-light to-pink-primary rounded-xl p-6 shadow-md border border-pink-primary"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium uppercase tracking-wide">Body Mass Index</p>
              <p className="text-4xl font-bold text-gray-900 mt-2">{result.bmi.toFixed(1)}</p>
              <p className="text-sm text-gray-700 mt-2 font-medium">{result.bmiCategory}</p>
            </div>
            <div className="w-16 h-16 bg-white/60 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 shadow-md"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium uppercase tracking-wide">Daily Calories</p>
              <p className="text-4xl font-bold text-white mt-2">{result.dailyCalories}</p>
              <p className="text-sm text-gray-300 mt-2 font-medium">Recommended intake</p>
            </div>
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Meal Plan */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span className="text-2xl">Your Daily Meal Plan</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Breakfast */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-pink-light rounded-lg p-5 border border-pink-primary hover:border-pink-medium transition-colors"
          >
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-2">
                <svg className="w-5 h-5 text-pink-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">Breakfast</h4>
            </div>
            <p className="text-gray-800 mb-2 font-medium">{result.mealPlan.breakfast.name}</p>
            <p className="text-sm text-gray-600">{result.mealPlan.breakfast.calories} calories</p>
          </motion.div>

          {/* Lunch */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-pink-light rounded-lg p-5 border border-pink-primary hover:border-pink-medium transition-colors"
          >
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-2">
                <svg className="w-5 h-5 text-pink-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">Lunch</h4>
            </div>
            <p className="text-gray-800 mb-2 font-medium">{result.mealPlan.lunch.name}</p>
            <p className="text-sm text-gray-600">{result.mealPlan.lunch.calories} calories</p>
          </motion.div>

          {/* Dinner */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-pink-light rounded-lg p-5 border border-pink-primary hover:border-pink-medium transition-colors"
          >
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-2">
                <svg className="w-5 h-5 text-pink-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">Dinner</h4>
            </div>
            <p className="text-gray-800 mb-2 font-medium">{result.mealPlan.dinner.name}</p>
            <p className="text-sm text-gray-600">{result.mealPlan.dinner.calories} calories</p>
          </motion.div>

          {/* Snacks */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-pink-light rounded-lg p-5 border border-pink-primary hover:border-pink-medium transition-colors"
          >
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-2">
                <svg className="w-5 h-5 text-pink-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h4 className="font-semibold text-gray-900">Snacks</h4>
            </div>
            <p className="text-gray-800 mb-2 font-medium">{result.mealPlan.snacks.name}</p>
            <p className="text-sm text-gray-600">{result.mealPlan.snacks.calories} calories</p>
          </motion.div>
        </div>

        {/* Total Calories */}
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Total Daily Calories: <span className="font-bold text-gray-800">{totalMealCalories}</span>
          </p>
        </div>
      </div>

      {/* Motivational Tip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 border border-gray-200"
      >
        <div className="flex items-start">
          <div className="w-10 h-10 bg-pink-accent rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Health Tip</h4>
            <p className="text-gray-700">{result.tip}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

