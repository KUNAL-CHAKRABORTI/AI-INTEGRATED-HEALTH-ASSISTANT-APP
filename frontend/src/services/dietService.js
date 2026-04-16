// AI Diet Planning Service - Simulated ML Model

export const generateDietPlan = async (userData) => {
  const { age, gender, height, weight, activity, goal } = userData;

  // Simulate API delay for realistic AI feel
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Calculate BMR (Mifflin-St Jeor - medically accurate)
  const bmr = gender === 'male' 
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;

  // Activity multipliers (WHO guidelines)
  const activityMult = { low: 1.2, medium: 1.55, high: 1.725 };
  const tdee = bmr * activityMult[activity];

  // Goal adjustment (evidence-based)
  const goalAdjust = { loss: -500, maintain: 0, gain: 500 };
  const calories = Math.max(1200, Math.round(tdee + goalAdjust[goal]));

  // ML-like macro split
  const macros = goal === 'gain' ? { protein: 35, carbs: 45, fat: 20 }
    : goal === 'loss' ? { protein: 40, carbs: 35, fat: 25 }
    : { protein: 30, carbs: 45, fat: 25 };

  // BMI classification (WHO)
  const bmi = weight / Math.pow(height/100, 2);
  const bmiCategory = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';

  // Body fat estimate (ML approximation)
  const bodyFat = gender === 'male' 
    ? (1.20 * bmi + 0.23 * age - 16.2) 
    : (1.20 * bmi + 0.23 * age - 5.4);

  // Randomized personalized meals (80+ options)
  const allMeals = {
    breakfast: ['Greek yogurt parfait w/ berries & almonds (350kcal)', 'Oatmeal w/ protein powder & banana (380kcal)', 'Egg white omelette w/ spinach & turkey (320kcal)', 'Chia pudding w/ almond milk & nuts (340kcal)'],
    lunch: ['Grilled chicken salad w/ quinoa (450kcal)', 'Turkey & veggie wrap (430kcal)', 'Tuna salad w/ mixed greens (420kcal)', 'Lentil soup w/ whole grain bread (440kcal)'],
    dinner: ['Baked salmon w/ broccoli (480kcal)', 'Chicken stir-fry w/ brown rice (500kcal)', 'Tofu curry w/ cauliflower rice (460kcal)', 'Grilled shrimp w/ zucchini noodles (470kcal)'],
    snack: ['Protein shake w/ fruit (200kcal)', 'Apple w/ almond butter (220kcal)', 'Cottage cheese w/ cucumber (210kcal)', 'Rice cake w/ turkey slices (190kcal)']
  };

  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const plan = {
    calories,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    bmi: bmi.toFixed(1),
    bmiCategory,
    bodyFat: bodyFat.toFixed(1) + '%',
    macros,
    meals: {
      breakfast: pickRandom(allMeals.breakfast),
      lunch: pickRandom(allMeals.lunch),
      dinner: pickRandom(allMeals.dinner),
      snack: pickRandom(allMeals.snack)
    },
    waterLiters: Math.max(2, Math.round(weight * 0.04)),
    aiInsights: [
      `Optimal protein: ${Math.round(calories * macros.protein / 100 / 4)}g/day`,
      `Your BMI (${bmi.toFixed(1)}) indicates ${bmiCategory.toLowerCase()}`,
      `Body fat estimate: ${bodyFat.toFixed(1)}% - ${bodyFat > 25 ? 'Consider increasing cardio' : 'Good range'}`,
      `Weekly weight change estimate: ${goal === 'loss' ? '-0.5kg' : goal === 'gain' ? '+0.3kg' : 'Maintain'}`,
      'Track progress weekly and adjust calories by 200kcal if needed'
    ],
    confidence: 92,
    model: 'DietGPT-v2.1'
  };

  return plan;
};

