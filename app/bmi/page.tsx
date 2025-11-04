'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function BMIPage() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState('');

  const calculateBMI = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!height || !weight) return;
    
    const heightInMeters = parseFloat(height) / 100;
    const weightInKg = parseFloat(weight);
    const bmiValue = weightInKg / (heightInMeters * heightInMeters);
    
    setBmi(bmiValue);
    
    if (bmiValue < 18.5) setCategory('Underweight');
    else if (bmiValue < 25) setCategory('Normal weight');
    else if (bmiValue < 30) setCategory('Overweight');
    else setCategory('Obese');
  };

  const getCategoryColor = () => {
    if (!category) return 'bg-gray-200';
    if (category === 'Normal weight') return 'bg-green-500';
    if (category === 'Underweight') return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-quicksand font-bold text-gray-900 mb-4">BMI Calculator</h1>
          <p className="text-lg text-gray-600 font-lato">
            Calculate your Body Mass Index to understand your health status
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <form onSubmit={calculateBMI} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                  Height (cm)
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                  placeholder="Enter your height"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                  placeholder="Enter your weight"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-pink-accent text-white py-4 rounded-lg font-quicksand font-semibold text-lg hover:bg-pink-medium transition-all duration-300"
              >
                Calculate BMI
              </button>
            </form>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {bmi !== null ? (
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-2xl shadow-xl p-8"
              >
                <div className="text-center mb-6">
                  <div className="text-6xl font-bold text-gray-900 mb-2 font-quicksand">
                    {bmi.toFixed(1)}
                  </div>
                  <div className="text-xl text-gray-600 font-lato">Your BMI</div>
                </div>

                <div className={`w-full h-4 rounded-full mb-4 ${getCategoryColor()}`} />

                <div className="text-center">
                  <div className="text-lg font-semibold text-gray-800 mb-4 font-quicksand">
                    Category: {category}
                  </div>
                  <div className="space-y-2 text-sm text-gray-600 font-lato">
                    <p>&lt; 18.5 = Underweight</p>
                    <p>18.5 - 24.9 = Normal weight</p>
                    <p>25 - 29.9 = Overweight</p>
                    <p>≥ 30 = Obese</p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full flex items-center justify-center">
                <div className="text-center text-gray-500 font-lato">
                  <svg className="w-16 h-16 mx-auto mb-4 text-pink-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p>Enter your height and weight to calculate BMI</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 bg-white rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-quicksand font-bold text-gray-900 mb-4">Understanding BMI</h2>
          <div className="space-y-4 text-gray-700 font-lato">
            <p>
              Body Mass Index (BMI) is a measure of body fat based on your height and weight. 
              It helps determine if you're at a healthy weight for your height.
            </p>
            <p>
              <strong className="font-quicksand">Underweight:</strong> BMI below 18.5 may indicate you're underweight.
            </p>
            <p>
              <strong className="font-quicksand">Normal weight:</strong> BMI between 18.5 and 24.9 indicates a healthy weight range.
            </p>
            <p>
              <strong className="font-quicksand">Overweight:</strong> BMI between 25 and 29.9 may indicate you need to manage your weight.
            </p>
            <p>
              <strong className="font-quicksand">Obese:</strong> BMI of 30 or above indicates obesity and increased health risks.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

