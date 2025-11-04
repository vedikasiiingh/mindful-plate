# 🌿 MindfulPlate - Personalized Meal Plan System

A beautiful, modern full-stack web application built with Next.js, React, TailwindCSS, and Framer Motion that provides personalized diet recommendations based on user inputs.

## ✨ Features

- **📊 BMI Calculation**: Automatic BMI calculation with category classification
- **🔥 Calorie Calculator**: Uses the scientifically accurate Mifflin-St Jeor Equation
- **🎯 Goal-Based Recommendations**: Tailored meal plans for weight loss, maintenance, or gain
- **🍽️ Personalized Meal Plans**: Breakfast, lunch, dinner, and healthy snacks with calorie counts
- **💡 Motivational Tips**: Daily quotes and tips to keep you motivated
- **📱 Responsive Design**: Works beautifully on mobile and desktop devices
- **🎨 Modern UI**: Soft pastel green color scheme with smooth animations

## 🚀 Tech Stack

- **Frontend**: Next.js 14 with React 18
- **Styling**: TailwindCSS with custom color palette
- **Animations**: Framer Motion
- **TypeScript**: Full type safety
- **Fonts**: Google Fonts (Poppins)

## 📦 Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Design Highlights

- **Color Scheme**: Soft mint and pastel green tones (#E8F5E9, #A5D6A7)
- **Typography**: Clean Poppins font family
- **Layout**: Card-based design with rounded corners and subtle shadows
- **Animations**: Smooth hover effects and transitions using Framer Motion
- **Gradient Background**: Beautiful green gradient backdrop

## 📋 User Inputs

The app collects the following information:
- Name
- Age
- Gender (Male/Female)
- Height (in centimeters)
- Weight (in kilograms)
- Activity Level (Sedentary to Very Active)
- Goal (Lose Weight / Maintain / Gain Weight)

## 🧮 Calculations

### BMI (Body Mass Index)
```
BMI = weight (kg) / height (m)²
```

### Daily Calorie Requirements (Mifflin-St Jeor Equation)

**For Men:**
```
BMR = 10 × weight + 6.25 × height - 5 × age + 5
```

**For Women:**
```
BMR = 10 × weight + 6.25 × height - 5 × age - 161
```

**Total Daily Energy Expenditure (TDEE):**
```
TDEE = BMR × Activity Multiplier
```

**Goal-Adjusted Calories:**
- Weight Loss: TDEE - 500 calories
- Weight Maintenance: TDEE (no adjustment)
- Weight Gain: TDEE + 500 calories

## 🍽️ Meal Plan Distribution

- Breakfast: 25% of daily calories
- Lunch: 35% of daily calories
- Dinner: 30% of daily calories
- Snacks: 10% of daily calories

## 📂 Project Structure

```
diet-recommender/
├── app/
│   ├── page.tsx           # Main page component
│   ├── layout.tsx          # Root layout
│   └── globals.css         # Global styles
├── components/
│   ├── DietForm.tsx        # Input form component
│   └── ResultCard.tsx      # Results display component
├── lib/
│   └── calculateDiet.ts    # Calculation logic and meal plans
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🎯 Usage

1. Enter your personal information in the form
2. Select your activity level and goal
3. Click "Get My Diet Plan" to see your personalized recommendations
4. View your BMI, daily calorie requirements, and meal plan
5. Use the floating "Recalculate" button to start over

## 🌟 Features Breakdown

- **Modular Components**: Clean separation of concerns with reusable components
- **Type Safety**: Full TypeScript implementation
- **Responsive**: Mobile-first design approach
- **Accessibility**: Proper form labels and semantic HTML
- **Performance**: Optimized with Next.js automatic code splitting
- **Animations**: Smooth Framer Motion transitions throughout

## 📱 Responsive Design

The app is fully responsive and adapts to:
- Mobile phones (320px and up)
- Tablets (768px and up)
- Desktops (1024px and up)

## 🔧 Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

You can customize colors in `tailwind.config.ts`:
```typescript
colors: {
  'mint-light': '#E8F5E9',
  'mint-medium': '#A5D6A7',
  'mint-dark': '#81C784',
}
```

## 📝 License

This project is open source and available for personal and commercial use.

## 🙏 Acknowledgments

- Designed with love and attention to detail
- Uses the scientifically proven Mifflin-St Jeor Equation
- Meal plans based on nutritional best practices

---

Built with ❤️ using Next.js, React, TailwindCSS, and Framer Motion

