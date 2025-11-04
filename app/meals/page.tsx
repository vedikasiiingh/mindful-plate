'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { calculateDiet } from '@/lib/calculateDiet';
import ResultCard from '@/components/ResultCard';

export default function MealsPage() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'female',
    height: '',
    weight: '',
    activityLevel: 'light',
    goal: 'lose',
    preferences: [] as string[],
    allergies: [] as string[],
  });
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const userInput = {
        name: formData.name,
        age: parseInt(formData.age),
        gender: formData.gender,
        height: parseFloat(formData.height),
        weight: parseFloat(formData.weight),
        activityLevel: formData.activityLevel,
        goal: formData.goal === 'lose' ? 'Lose Weight' : formData.goal === 'gain' ? 'Gain Weight' : 'Maintain Weight',
        preferences: formData.preferences,
        allergies: formData.allergies,
      };

      const dietResult = calculateDiet(userInput);
      setResult({ ...dietResult, userName: userInput.name });
      setIsLoading(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const toggleArrayValue = (key: 'preferences' | 'allergies', value: string) => {
    setFormData(prev => {
      const exists = (prev as any)[key].includes(value);
      const next = exists ? (prev as any)[key].filter((v: string) => v !== value) : [...(prev as any)[key], value];
      return { ...prev, [key]: next };
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-white">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-quicksand font-bold text-gray-900 mb-4">Personalized Meal Plans</h1>
          <p className="text-lg text-gray-600 font-lato">
            Get customized meal recommendations based on your goals and lifestyle
          </p>
        </motion.div>

        {!result ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                    Age
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                    placeholder="Age"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                  >
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                    Goal
                  </label>
                  <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                  >
                    <option value="lose">Lose Weight</option>
                    <option value="maintain">Maintain Weight</option>
                    <option value="gain">Gain Weight</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    required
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
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                    placeholder="Weight"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                  Dietary Preference
                </label>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {['omnivore','pescatarian','vegetarian','vegan'].map(p => (
                    <label key={p} className="flex items-center gap-2 border rounded-lg px-3 py-2">
                      <input
                        type="radio"
                        name="preferenceRadio"
                        value={p}
                        checked={formData.preferences[0] === p}
                        onChange={() => setFormData(prev => ({ ...prev, preferences: [p] }))}
                      />
                      <span className="capitalize">{p}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                  Allergies
                </label>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {['nuts','dairy','gluten','eggs','shellfish'].map(a => (
                    <label key={a} className="flex items-center gap-2 border rounded-lg px-3 py-2">
                      <input
                        type="checkbox"
                        checked={formData.allergies.includes(a)}
                        onChange={() => toggleArrayValue('allergies', a)}
                      />
                      <span className="capitalize">{a}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-quicksand">
                  Activity Level
                </label>
                <select
                  name="activityLevel"
                  value={formData.activityLevel}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all font-lato"
                >
                  <option value="sedentary">Sedentary (Little to no exercise)</option>
                  <option value="light">Light (Exercise 1-3 days/week)</option>
                  <option value="moderate">Moderate (Exercise 3-5 days/week)</option>
                  <option value="active">Active (Exercise 6-7 days/week)</option>
                  <option value="veryActive">Very Active (Physical job + exercise)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-pink-accent text-white py-4 rounded-lg font-quicksand font-semibold text-lg hover:bg-pink-medium transition-all duration-300 disabled:opacity-50"
              >
                {isLoading ? 'Generating Meal Plan...' : 'Get My Meal Plan'}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <ResultCard result={result} userName={result.userName} />
            <div className="mt-4 text-center">
              <button
                onClick={() => setResult(null)}
                className="px-6 py-3 bg-pink-accent text-white rounded-lg font-quicksand font-semibold hover:bg-pink-medium transition-all"
              >
                Generate New Plan
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

