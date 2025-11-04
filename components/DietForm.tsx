'use client';

import React from 'react';

interface DietFormProps {
  onSubmit: (formData: any) => void;
  isLoading: boolean;
}

export default function DietForm({ onSubmit, isLoading }: DietFormProps) {
  const [formData, setFormData] = React.useState({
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name: formData.name,
      age: parseInt(formData.age),
      gender: formData.gender,
      height: parseFloat(formData.height),
      weight: parseFloat(formData.weight),
      activityLevel: formData.activityLevel,
      goal: formData.goal,
      preferences: formData.preferences,
      allergies: formData.allergies,
    });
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
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all"
          placeholder="Enter your name"
        />
      </div>

      {/* Preferences */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Preference</label>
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

      {/* Allergies */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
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

      {/* Age & Gender Row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
            Age
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            min="1"
            max="120"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all"
            placeholder="Age"
          />
        </div>
        <div>
          <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
            Gender
          </label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all"
          >
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>
      </div>

      {/* Height & Weight Row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="height" className="block text-sm font-medium text-gray-700 mb-2">
            Height (cm)
          </label>
          <input
            type="number"
            id="height"
            name="height"
            value={formData.height}
            onChange={handleChange}
            required
            min="50"
            max="250"
            step="0.1"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all"
            placeholder="Height"
          />
        </div>
        <div>
          <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
            Weight (kg)
          </label>
          <input
            type="number"
            id="weight"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            required
            min="20"
            max="300"
            step="0.1"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all"
            placeholder="Weight"
          />
        </div>
      </div>

      {/* Activity Level */}
      <div>
        <label htmlFor="activityLevel" className="block text-sm font-medium text-gray-700 mb-2">
          Activity Level
        </label>
        <select
          id="activityLevel"
          name="activityLevel"
          value={formData.activityLevel}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all"
        >
          <option value="sedentary">Sedentary (Little to no exercise)</option>
          <option value="light">Light (Exercise 1-3 days/week)</option>
          <option value="moderate">Moderate (Exercise 3-5 days/week)</option>
          <option value="active">Active (Exercise 6-7 days/week)</option>
          <option value="veryActive">Very Active (Physical job + exercise)</option>
        </select>
      </div>

      {/* Goal */}
      <div>
        <label htmlFor="goal" className="block text-sm font-medium text-gray-700 mb-2">
          Goal
        </label>
        <select
          id="goal"
          name="goal"
          value={formData.goal}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-accent focus:border-transparent outline-none transition-all"
        >
          <option value="lose">Lose Weight</option>
          <option value="maintain">Maintain Weight</option>
          <option value="gain">Gain Weight</option>
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gray-900 text-white py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Calculating...' : 'Generate Diet Plan'}
      </button>
    </form>
  );
}

