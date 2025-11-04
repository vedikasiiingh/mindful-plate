'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import DietForm from '@/components/DietForm';
import ResultCard from '@/components/ResultCard';
import { calculateDiet, DietResult } from '@/lib/calculateDiet';

export default function Home() {
  const [result, setResult] = useState<DietResult | null>(null);
  const [userName, setUserName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(true);

  const handleFormSubmit = (formData: any) => {
    setIsLoading(true);
    setUserName(formData.name);
    
    // Simulate API call delay
    setTimeout(() => {
      const dietResult = calculateDiet(formData);
      setResult(dietResult);
      setShowForm(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleRecalculate = () => {
    setResult(null);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-white">
      {/* Floating Recalculate Button */}
      {result && !showForm && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRecalculate}
          className="fixed bottom-8 right-8 bg-gray-800 text-white rounded-full px-6 py-4 shadow-2xl hover:shadow-3xl transition-all duration-300 z-50 flex items-center gap-2 font-medium hover:bg-gray-700"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="hidden sm:inline">Recalculate</span>
        </motion.button>
      )}

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-quicksand font-bold text-gray-900 mb-4">MindfulPlate</h1>
          <p className="text-lg text-gray-600 font-lato">Personalized nutrition plans tailored to your goals</p>
        </motion.div>

        {/* Form or Result */}
        <div className="max-w-2xl mx-auto">
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-2xl p-8"
            >
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Get Started
                </h2>
                <p className="text-gray-600">
                  Provide your information to receive personalized nutrition recommendations
                </p>
              </div>
              <DietForm onSubmit={handleFormSubmit} isLoading={isLoading} />
            </motion.div>
          )}

          {result && !showForm && (
            <ResultCard result={result} userName={userName} />
          )}
        </div>

        {/* Features */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            <Link href="/bmi" className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-pink-light rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:bg-pink-primary transition-colors">
                <svg className="w-6 h-6 text-pink-accent group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-quicksand font-bold text-gray-900 mb-2 text-center group-hover:text-pink-accent">BMI Calculator</h3>
              <p className="text-sm text-gray-600 text-center font-lato">Calculate your body mass index</p>
            </Link>
            <Link href="/calories" className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-pink-light rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:bg-pink-primary transition-colors">
                <svg className="w-6 h-6 text-pink-accent group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-quicksand font-bold text-gray-900 mb-2 text-center group-hover:text-pink-accent">Calorie Calculator</h3>
              <p className="text-sm text-gray-600 text-center font-lato">Calculate your daily calorie needs</p>
            </Link>
            <Link href="/meals" className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-pink-light rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:bg-pink-primary transition-colors">
                <svg className="w-6 h-6 text-pink-accent group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="font-quicksand font-bold text-gray-900 mb-2 text-center group-hover:text-pink-accent">Personalized Meals</h3>
              <p className="text-sm text-gray-600 text-center font-lato">Get custom meal plans</p>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}

