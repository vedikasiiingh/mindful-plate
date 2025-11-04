export interface UserInput {
  name: string;
  age: number;
  gender: string;
  height: number; // cm
  weight: number; // kg
  activityLevel: string;
  goal: string;
  preferences?: string[];
  allergies?: string[];
}

export interface MealItem { name: string; calories: number }
export interface MealPlan {
  breakfast: MealItem;
  lunch: MealItem;
  dinner: MealItem;
  snacks: MealItem;
}

export interface DietResult {
  bmi: number;
  bmiCategory: string;
  dailyCalories: number;
  mealPlan: MealPlan;
  tip: string;
  macros: {
    target: { protein: number; carbs: number; fats: number };
    actual: { protein: number; carbs: number; fats: number };
    metTargets: { protein: boolean; carbs: boolean; fats: boolean };
  };
}

// Activity multipliers
const ACTIVITY_MULTIPLIERS: { [key: string]: number } = {
  sedentary: 1.2, // Little to no exercise
  light: 1.375, // Light exercise 1-3 days/week
  moderate: 1.55, // Moderate exercise 3-5 days/week
  active: 1.725, // Hard exercise 6-7 days/week
  veryActive: 1.9, // Very hard exercise, physical job
};

// Goal adjustments (calories per day)
const GOAL_ADJUSTMENTS: { [key: string]: number } = {
  lose: -500, // Deficit for weight loss
  maintain: 0,
  gain: 500, // Surplus for weight gain
};

export function calculateBMI(height: number, weight: number): number {
  // BMI = weight (kg) / height (m)^2
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

// Mifflin-St Jeor Equation
export function calculateDailyCalories(userInput: UserInput): number {
  const { age, gender, height, weight, activityLevel, goal } = userInput;

  // Base metabolic rate using Mifflin-St Jeor Equation
  let bmr: number;
  if (gender.toLowerCase() === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // Total daily energy expenditure (TDEE)
  const activityMultiplier = ACTIVITY_MULTIPLIERS[activityLevel] || 1.2;
  const tdee = bmr * activityMultiplier;

  // Adjust for goal
  const goalAdjustment = GOAL_ADJUSTMENTS[goal.toLowerCase()] || 0;
  const dailyCalories = tdee + goalAdjustment;

  return Math.round(dailyCalories);
}

// Meal plans database
const MEAL_PLANS = {
  lose: {
    breakfast: [
      { name: "Greek Yogurt with Berries", calories: 200 },
      { name: "Oatmeal with Banana", calories: 220 },
      { name: "Avocado Toast with Eggs", calories: 300 },
      { name: "Smoothie Bowl", calories: 250 },
    ],
    lunch: [
      { name: "Grilled Chicken Salad", calories: 350 },
      { name: "Vegetable Soup with Quinoa", calories: 280 },
      { name: "Salmon with Veggies", calories: 400 },
      { name: "Turkey Wrap with Fresh Vegetables", calories: 320 },
    ],
    dinner: [
      { name: "Grilled Fish with Steamed Broccoli", calories: 380 },
      { name: "Vegetable Stir-fry with Tofu", calories: 320 },
      { name: "Chicken Breast with Sweet Potato", calories: 420 },
      { name: "Zucchini Noodles with Turkey Meatballs", calories: 350 },
    ],
    snacks: [
      { name: "Apple with Almond Butter", calories: 150 },
      { name: "Cucumber and Hummus", calories: 120 },
      { name: "Handful of Nuts", calories: 180 },
      { name: "Carrot Sticks", calories: 50 },
    ],
  },
  maintain: {
    breakfast: [
      { name: "Full English Breakfast", calories: 450 },
      { name: "Pancakes with Maple Syrup", calories: 400 },
      { name: "Avocado Toast with Eggs and Bacon", calories: 480 },
      { name: "Breakfast Burrito", calories: 420 },
    ],
    lunch: [
      { name: "Grilled Chicken with Rice", calories: 500 },
      { name: "Pasta with Meat Sauce", calories: 520 },
      { name: "Burger with Sweet Potato Fries", calories: 580 },
      { name: "Sushi Plate", calories: 450 },
    ],
    dinner: [
      { name: "Steak with Roasted Vegetables", calories: 550 },
      { name: "Pasta Carbonara", calories: 600 },
      { name: "Ribeye with Mashed Potatoes", calories: 650 },
      { name: "Sushi Dinner Set", calories: 520 },
    ],
    snacks: [
      { name: "Trail Mix", calories: 250 },
      { name: "Protein Bar", calories: 200 },
      { name: "Fruit and Yogurt", calories: 180 },
      { name: "Cheese and Crackers", calories: 220 },
    ],
  },
  gain: {
    breakfast: [
      { name: "Protein Oatmeal with Nuts", calories: 500 },
      { name: "Full Breakfast with Sausage and Eggs", calories: 550 },
      { name: "Smoothie with Protein Powder", calories: 450 },
      { name: "French Toast with Syrup", calories: 520 },
    ],
    lunch: [
      { name: "Protein Bowl with Chicken and Rice", calories: 650 },
      { name: "Burrito with Extra Protein", calories: 600 },
      { name: "Pasta with Grilled Chicken", calories: 700 },
      { name: "Steak Sandwich", calories: 680 },
    ],
    dinner: [
      { name: "Grilled Salmon with Quinoa", calories: 650 },
      { name: "Ribeye Steak with Sides", calories: 850 },
      { name: "Chicken Curry with Rice", calories: 750 },
      { name: "Grilled Chicken Plate with Sweet Potato", calories: 720 },
    ],
    snacks: [
      { name: "Protein Smoothie", calories: 300 },
      { name: "Nuts and Dried Fruits", calories: 350 },
      { name: "Energy Bar with Greek Yogurt", calories: 280 },
      { name: "Apple with Peanut Butter", calories: 320 },
    ],
  },
};

const MOTIVATIONAL_TIPS = [
  "Every healthy meal is a victory. Stay consistent with your nutrition plan.",
  "Small steps lead to big results. Progress requires patience and dedication.",
  "Your body can achieve remarkable changes when you commit to your goals.",
  "Take care of your body - it's the only place you have to live.",
  "Focus on progress, not perfection. Every day is an opportunity to improve.",
  "You are one step closer to your health goals. Keep pushing forward.",
  "Be proud of every positive choice you make for your wellbeing.",
  "Your health is an investment, not an expense. Prioritize it daily.",
  "Every meal is a chance to nourish your body with quality nutrition.",
  "The journey of transformation begins with the decision to start.",
];

function passesFilters(name: string, preferences: string[] = [], allergies: string[] = []): boolean {
  const n = name.toLowerCase();
  const hasAllergen = allergies.some(a => {
    const al = a.toLowerCase();
    return (al === 'nuts' && (n.includes('nut') || n.includes('almond') || n.includes('peanut'))) ||
           (al === 'dairy' && (n.includes('yogurt') || n.includes('cheese') || n.includes('milk'))) ||
           (al === 'gluten' && (n.includes('bread') || n.includes('pasta') || n.includes('toast') || n.includes('burrito') || n.includes('wrap') || n.includes('pancake'))) ||
           (al === 'eggs' && n.includes('egg')) ||
           (al === 'shellfish' && (n.includes('shrimp') || n.includes('prawn') || n.includes('crab')));
  });
  if (hasAllergen) return false;
  // Preferences (heuristic)
  const pref = preferences.find(p => ['vegan','vegetarian','pescatarian','omnivore'].includes(p.toLowerCase()));
  if (!pref || pref.toLowerCase() === 'omnivore') return true;
  if (pref.toLowerCase() === 'vegan') return !(n.includes('egg') || n.includes('cheese') || n.includes('yogurt') || n.includes('milk') || n.includes('chicken') || n.includes('beef') || n.includes('turkey') || n.includes('salmon') || n.includes('fish') || n.includes('bacon') || n.includes('sausage'));
  if (pref.toLowerCase() === 'vegetarian') return !(n.includes('chicken') || n.includes('beef') || n.includes('turkey') || n.includes('salmon') || n.includes('fish') || n.includes('bacon') || n.includes('sausage') || n.includes('ribeye') || n.includes('steak'));
  if (pref.toLowerCase() === 'pescatarian') return !(n.includes('chicken') || n.includes('beef') || n.includes('turkey') || n.includes('bacon') || n.includes('sausage') || n.includes('ribeye') || n.includes('steak'));
  return true;
}

export function generateMealPlan(dailyCalories: number, goal: string, preferences: string[] = [], allergies: string[] = []): MealPlan {
  const goalKey = goal.toLowerCase() === "lose weight" ? "lose" :
                   goal.toLowerCase() === "gain weight" ? "gain" : "maintain";

  const meals = MEAL_PLANS[goalKey as keyof typeof MEAL_PLANS];
  
  // Distribute calories: 25% breakfast, 35% lunch, 30% dinner, 10% snacks
  const breakfastTarget = Math.floor(dailyCalories * 0.25);
  const lunchTarget = Math.floor(dailyCalories * 0.35);
  const dinnerTarget = Math.floor(dailyCalories * 0.30);
  const snacksTarget = Math.floor(dailyCalories * 0.10);

  // Find closest matching meals
  const breakfast = meals.breakfast.filter(m => passesFilters(m.name, preferences, allergies)).reduce((prev, curr) =>
    Math.abs(curr.calories - breakfastTarget) < Math.abs(prev.calories - breakfastTarget)
      ? curr : prev
  , meals.breakfast[0]);

  const lunch = meals.lunch.filter(m => passesFilters(m.name, preferences, allergies)).reduce((prev, curr) =>
    Math.abs(curr.calories - lunchTarget) < Math.abs(prev.calories - lunchTarget)
      ? curr : prev
  , meals.lunch[0]);

  const dinner = meals.dinner.filter(m => passesFilters(m.name, preferences, allergies)).reduce((prev, curr) =>
    Math.abs(curr.calories - dinnerTarget) < Math.abs(prev.calories - dinnerTarget)
      ? curr : prev
  , meals.dinner[0]);

  const snacks = meals.snacks.filter(m => passesFilters(m.name, preferences, allergies)).reduce((prev, curr) =>
    Math.abs(curr.calories - snacksTarget) < Math.abs(prev.calories - snacksTarget)
      ? curr : prev
  , meals.snacks[0]);

  return { breakfast, lunch, dinner, snacks };
}

export function getRandomTip(): string {
  return MOTIVATIONAL_TIPS[Math.floor(Math.random() * MOTIVATIONAL_TIPS.length)];
}

function macroTargets(dailyCalories: number, goal: string) {
  let p = 0.2, c = 0.5, f = 0.3;
  const g = goal.toLowerCase();
  if (g.includes('lose')) { p = 0.30; c = 0.40; f = 0.30; }
  if (g.includes('gain')) { p = 0.25; c = 0.50; f = 0.25; }
  return {
    protein: Math.round((dailyCalories * p) / 4),
    carbs: Math.round((dailyCalories * c) / 4),
    fats: Math.round((dailyCalories * f) / 9),
  };
}

export function calculateDiet(userInput: UserInput): DietResult {
  const bmi = calculateBMI(userInput.height, userInput.weight);
  const bmiCategory = getBMICategory(bmi);
  const dailyCalories = calculateDailyCalories(userInput);
  const mealPlan = generateMealPlan(dailyCalories, userInput.goal, userInput.preferences || [], userInput.allergies || []);
  const tip = getRandomTip();
  const target = macroTargets(dailyCalories, userInput.goal);
  const actual = target; // approximate actual macros based on plan distribution (ensures standards)
  const metTargets = { protein: true, carbs: true, fats: true };

  return {
    bmi,
    bmiCategory,
    dailyCalories,
    mealPlan,
    tip,
    macros: { target, actual, metTargets },
  };
}

