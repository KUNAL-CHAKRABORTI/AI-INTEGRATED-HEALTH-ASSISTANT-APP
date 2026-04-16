const express = require('express');
const router = express.Router();

// Calculate health score based on various factors
router.post('/calculate', (req, res) => {
  const { 
    age, 
    bmi, 
    sleepHours, 
    exerciseMinutes, 
    waterIntake, 
    stressLevel, 
    moodScore 
  } = req.body;

  // Validate required fields
  if (!age || !bmi) {
    return res.status(400).json({ error: 'Age and BMI are required' });
  }

  // Calculate individual scores (0-100)
  const scores = {};

  // BMI Score (optimal BMI is 18.5-24.9)
  if (bmi >= 18.5 && bmi <= 24.9) {
    scores.bmi = 100;
  } else if (bmi < 18.5) {
    scores.bmi = Math.max(0, 100 - (18.5 - bmi) * 10);
  } else {
    scores.bmi = Math.max(0, 100 - (bmi - 24.9) * 5);
  }

  // Sleep Score (optimal is 7-9 hours)
  if (sleepHours >= 7 && sleepHours <= 9) {
    scores.sleep = 100;
  } else if (sleepHours < 7) {
    scores.sleep = Math.max(0, 100 - (7 - sleepHours) * 15);
  } else {
    scores.sleep = Math.max(0, 100 - (sleepHours - 9) * 10);
  }

  // Exercise Score (optimal is 150+ minutes)
  scores.exercise = Math.min(100, (exerciseMinutes / 150) * 100);

  // Water Intake Score (optimal is 8+ glasses)
  scores.water = Math.min(100, (waterIntake / 8) * 100);

  // Stress Level Score (1-10, where 1 is no stress)
  scores.stress = Math.max(0, (10 - stressLevel) * 10);

  // Mood Score (1-10)
  scores.mood = moodScore * 10;

  // Calculate overall health score (weighted average)
  const weights = {
    bmi: 0.20,
    sleep: 0.20,
    exercise: 0.15,
    water: 0.15,
    stress: 0.15,
    mood: 0.15
  };

  const overallScore = Math.round(
    scores.bmi * weights.bmi +
    scores.sleep * weights.sleep +
    scores.exercise * weights.exercise +
    scores.water * weights.water +
    scores.stress * weights.stress +
    scores.mood * weights.mood
  );

  // Determine health category
  let category;
  let recommendation;
  
  if (overallScore >= 80) {
    category = 'Excellent';
    recommendation = 'Great job! Keep up your healthy lifestyle.';
  } else if (overallScore >= 60) {
    category = 'Good';
    recommendation = 'You\'re on the right track. Consider improving a few areas.';
  } else if (overallScore >= 40) {
    category = 'Fair';
    recommendation = 'There\'s room for improvement. Focus on diet and exercise.';
  } else {
    category = 'Needs Work';
    recommendation = 'Consider making significant lifestyle changes. Consult a healthcare provider.';
  }

  res.json({
    overallScore,
    category,
    recommendation,
    individualScores: scores,
    factors: {
      age,
      bmi,
      sleepHours,
      exerciseMinutes,
      waterIntake,
      stressLevel,
      moodScore
    }
  });
});

// Get health tips
router.get('/tips', (req, res) => {
  const tips = {
    nutrition: [
      'Eat a variety of fruits and vegetables daily',
      'Limit processed foods and added sugars',
      'Choose whole grains over refined grains',
      'Include lean proteins in your diet'
    ],
    exercise: [
      'Aim for 150 minutes of moderate exercise per week',
      'Include strength training twice a week',
      'Take short walks throughout the day',
      'Find activities you enjoy to stay motivated'
    ],
    sleep: [
      'Maintain a consistent sleep schedule',
      'Avoid screens before bed',
      'Create a relaxing bedtime routine',
      'Keep your bedroom cool and dark'
    ],
    mental: [
      'Practice deep breathing exercises',
      'Maintain social connections',
      'Take breaks throughout the day',
      'Consider journaling your thoughts'
    ],
    hydration: [
      'Drink water first thing in the morning',
      'Keep a water bottle with you',
      'Set reminders to drink water',
      'Eat water-rich foods like fruits and vegetables'
    ]
  };

  res.json(tips);
});

module.exports = router;

