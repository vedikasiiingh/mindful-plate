'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function CaloriesPage() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('female');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [activityLevel, setActivityLevel] = useState('sedentary');
  const [bmr, setBmr] = useState<number | null>(null);
  const [tdee, setTdee] = useState<number | null>(null);

  const ACTIVITY_MULTIPLIERS: { [key: string]: { value: number; label: string } } = {
    sedentary: { value: 1.2, label: 'Little to no exercise' },
    light: { value: 1.375, label: 'Exercise 1-3 days/week' },
    moderate: { value: 1.55, label: 'Exercise 3-5 days/week' },
    active: { value: 1.725, label: 'Exercise 6-7 days/week' },
    veryActive: { value: 1.9, label: 'Very hard exercise or physical job' },
  };

  const calculateCalories = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!age || !height || !weight) return;

    const ageNum = parseFloat(age);
    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);

    // Mifflin-St Jeor Equation
    let bmrValue: number;
    if (gender === 'male') {
      bmrValue = 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5;
    } else {
      bmrValue = 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;
    }

    const activityMultiplier = ACTIVITY_MULTIPLIERS[activityLevel].value;
    const tdeeValue = bmrValue * activityMultiplier;

    setBmr(Math.round(bmrValue));
    setTdee(Math.round(tdeeValue));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-white">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-quicksand font-bold text-gray-900 mb-4">Calorie Calculator</h1>
          <p className="text-lg text-gray-600 font-lato">
            Calculate your daily calorie needs using the Mifflin-St Jeor Equation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-quicksand font-bold text-gray-900 mb-6">Your Information</h2>
            <form onSubmit={calculateCalories} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                    Age
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                    placeholder="Age"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                    Gender
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                  >
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                    placeholder="Height"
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
                    placeholder="Weight"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                  Activity Level
                </label>
                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                >
                  {Object.entries(ACTIVITY_MULTIPLIERS).map(([key, { label }]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-pink-accent text-white py-4 rounded-lg font-quicksand font-semibold text-lg hover:bg-pink-medium transition-all duration-300"
              >
                Calculate Calories
              </button>
            </form>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {bmr !== null && tdee !== null ? (
              <>
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="bg-white rounded-2xl shadow-xl p-8"
                >
                  <div className="text-center mb-6">
                    <div className="text-5xl font-bold text-pink-accent mb-2 font-quicksand">
                      {bmr}
                    </div>
                    <div className="text-lg text-gray-600 font-lato">BMR (Basal Metabolic Rate)</div>
                    <p className="text-sm text-gray-500 mt-2 font-lato">
                      Calories needed at rest
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-pink-accent to-pink-medium rounded-2xl shadow-xl p-8 text-white"
                >
                  <div className="text-center">
                    <div className="text-5xl font-bold mb-2 font-quicksand">
                      {tdee}
                    </div>
                    <div className="text-lg mb-2 font-lato">TDEE (Total Daily Energy Expenditure)</div>
                    <p className="text-sm text-white/90 font-lato">
                      {ACTIVITY_MULTIPLIERS[activityLevel].label}
                    </p>
                  </div>
                </motion.div>
              </>
            ) : (
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-2xl shadow-xl p-12 h-full flex items-center justify-center"
              >
                <div className="text-center text-gray-500 font-lato">
                  <svg className="w-16 h-16 mx-auto mb-4 text-pink-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <p>Enter your information to calculate your calorie needs</p>
                </div>
              </motion.div>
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
          <h2 className="text-2xl font-quicksand font-bold text-gray-900 mb-4">About the Calculation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 text-gray-700 font-lato">
              <h3 className="font-bold text-gray-900 font-quicksand">BMR (Basal Metabolic Rate)</h3>
              <p>
                Your BMR is the number of calories your body needs to perform basic functions like breathing, 
                circulation, and cell production.
              </p>
              <p className="text-sm text-gray-600">
                Calculated using the Mifflin-St Jeor Equation, which is considered the most accurate formula.
              </p>
            </div>
            <div className="space-y-4 text-gray-700 font-lato">
              <h3 className="font-bold text-gray-900 font-quicksand">TDEE (Total Daily Energy Expenditure)</h3>
              <p>
                Your TDEE is the total calories you burn in a day, including physical activity and exercise.
              </p>
              <p className="text-sm text-gray-600">
                This is your maintenance calorie level. Adjust based on your goals:
              </p>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li><strong>Weight loss:</strong> TDEE - 500 calories</li>
                <li><strong>Weight maintenance:</strong> TDEE</li>
                <li><strong>Weight gain:</strong> TDEE + 500 calories</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

