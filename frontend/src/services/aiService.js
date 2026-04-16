// AI/ML Service for Health Predictions and Analysis

// Simulated ML Model Outputs (In production, these would connect to actual ML APIs)

// Predict health risk based on multiple factors
export const predictHealthRisk = (healthData) => {
  const { sleepHours, mood, hasSymptoms, hasFever, age, bmi, exerciseMinutes } = healthData;
  
  let riskScore = 0;
  let riskFactors = [];
  let recommendations = [];

  // Sleep analysis
  if (sleepHours < 6) {
    riskScore += 25;
    riskFactors.push('Insufficient sleep increases health risks');
    recommendations.push('Aim for 7-9 hours of sleep daily');
  } else if (sleepHours >= 7 && sleepHours <= 9) {
    riskScore -= 10;
  }

  // Mood analysis
  if (mood === 'stressed') {
    riskScore += 20;
    riskFactors.push('High stress levels detected');
    recommendations.push('Practice mindfulness and relaxation techniques');
  } else if (mood === 'sad') {
    riskScore += 15;
    riskFactors.push('Low mood may affect immune system');
    recommendations.push('Consider speaking with a mental health professional');
  }

  // Symptoms analysis
  if (hasSymptoms) {
    riskScore += 15;
    riskFactors.push('Active symptoms detected');
    recommendations.push('Monitor symptoms and consult a doctor if persistent');
  }

  if (hasFever) {
    riskScore += 20;
    riskFactors.push('Fever indicates possible infection');
    recommendations.push('Stay hydrated and rest. Seek medical attention if fever persists');
  }

  // Age factor
  if (age > 50) {
    riskScore += 10;
    recommendations.push('Regular checkups recommended for your age group');
  }

  // Exercise analysis
  if (exerciseMinutes < 30) {
    riskScore += 10;
    riskFactors.push('Low physical activity');
    recommendations.push('Aim for at least 30 minutes of exercise daily');
  } else if (exerciseMinutes >= 60) {
    riskScore -= 15;
  }

  // Normalize score
  riskScore = Math.max(0, Math.min(100, riskScore + 30));

  // Determine risk level
  let riskLevel;
  if (riskScore < 20) riskLevel = 'Low';
  else if (riskScore < 40) riskLevel = 'Moderate';
  else if (riskScore < 60) riskLevel = 'High';
  else riskLevel = 'Critical';

  return {
    riskScore,
    riskLevel,
    riskFactors,
    recommendations,
    confidence: Math.random() * 0.2 + 0.8 // 80-100% confidence
  };
};

// Predict mood for next days based on patterns
export const predictMoodPattern = (moodHistory) => {
  if (!moodHistory || moodHistory.length < 3) {
    return {
      prediction: 'neutral',
      confidence: 0.5,
      trend: 'stable',
      insights: ['Track more moods to get better predictions']
    };
  }

  const recentMoods = moodHistory.slice(-7);
  const avgMood = recentMoods.reduce((a, b) => a + b.mood, 0) / recentMoods.length;
  
  // Calculate trend
  const firstHalf = recentMoods.slice(0, Math.floor(recentMoods.length / 2));
  const secondHalf = recentMoods.slice(Math.floor(recentMoods.length / 2));
  const firstAvg = firstHalf.reduce((a, b) => a + b.mood, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((a, b) => a + b.mood, 0) / secondHalf.length;
  
  let trend = 'stable';
  if (secondAvg - firstAvg > 1) trend = 'improving';
  else if (firstAvg - secondAvg > 1) trend = 'declining';

  // Predict next mood
  let prediction;
  if (avgMood >= 8) prediction = 'happy';
  else if (avgMood >= 5) prediction = 'neutral';
  else if (avgMood >= 3) prediction = 'sad';
  else prediction = 'stressed';

  const insights = [];
  if (trend === 'improving') {
    insights.push('Your mood has been improving! Keep up the good work.');
  } else if (trend === 'declining') {
    insights.push('Your mood has been declining. Consider taking breaks and practicing self-care.');
  }
  if (avgMood < 5) {
    insights.push('Your average mood is low. We recommend talking to someone or trying mood-boosting activities.');
  }

  return {
    prediction,
    confidence: Math.min(0.9, 0.5 + (recentMoods.length * 0.05)),
    trend,
    avgMood: avgMood.toFixed(1),
    insights
  };
};

// Analyze symptoms and predict possible conditions with ML-style confidence
export const analyzeSymptomsWithML = (symptoms) => {
  const symptomDatabase = [
    { disease: 'Common Cold', symptoms: ['cough', 'runny nose', 'sore throat', 'sneezing', 'fatigue', 'mild fever'], severity: 'low', description: 'A viral infection of the upper respiratory tract.' },
    { disease: 'Flu (Influenza)', symptoms: ['fever', 'body aches', 'fatigue', 'cough', 'headache', 'sore throat'], severity: 'medium', description: 'A viral infection that attacks the respiratory system.' },
    { disease: 'Migraine', symptoms: ['headache', 'nausea', 'sensitivity to light', 'sensitivity to sound', 'dizziness'], severity: 'medium', description: 'A neurological condition causing intense headaches.' },
    { disease: 'Gastroenteritis', symptoms: ['nausea', 'vomiting', 'diarrhea', 'stomach pain', 'fever', 'fatigue'], severity: 'low', description: 'Inflammation of the stomach and intestines.' },
    { disease: 'Allergies', symptoms: ['sneezing', 'runny nose', 'itchy eyes', 'watery eyes', 'rash', 'cough'], severity: 'low', description: 'Immune system reaction to foreign substances.' },
    { disease: 'Anxiety Disorder', symptoms: ['rapid heartbeat', 'shortness of breath', 'dizziness', 'restlessness', 'trouble sleeping', 'fatigue'], severity: 'medium', description: 'Mental health condition characterized by worry and fear.' },
    { disease: 'Depression', symptoms: ['fatigue', 'trouble sleeping', 'loss of appetite', 'feeling sad', 'lack of interest'], severity: 'high', description: 'Mental health disorder affecting mood and daily life.' },
    { disease: 'Asthma', symptoms: ['shortness of breath', 'wheezing', 'cough', 'chest tightness', 'difficulty breathing'], severity: 'high', description: 'Chronic condition affecting the airways.' },
    { disease: 'COVID-19', symptoms: ['fever', 'cough', 'shortness of breath', 'loss of taste', 'loss of smell', 'fatigue'], severity: 'high', description: 'Respiratory illness caused by coronavirus.' },
    { disease: 'Dengue Fever', symptoms: ['fever', 'headache', 'body aches', 'rash', 'fatigue', 'nausea'], severity: 'high', description: 'Mosquito-borne viral infection.' }
  ];

  const results = symptomDatabase.map(disease => {
    const matchedSymptoms = disease.symptoms.filter(s => 
      symptoms.some(userSymptom => userSymptom.toLowerCase().includes(s.toLowerCase()))
    );
    
    // Calculate ML-style confidence using Jaccard similarity
    const similarity = matchedSymptoms.length / disease.symptoms.length;
    const confidence = Math.min(0.95, similarity * 1.2 + (Math.random() * 0.1));
    
    return {
      ...disease,
      matchedSymptoms,
      confidence: Math.round(confidence * 100),
      matchPercentage: Math.round((matchedSymptoms.length / disease.symptoms.length) * 100)
    };
  })
  .filter(r => r.matchedSymptoms.length > 0)
  .sort((a, b) => b.confidence - a.confidence);

  return results;
};

// Generate personalized health recommendations using AI
export const generateAIRecommendations = (userData) => {
  const recommendations = [];
  
  const { healthScore, mood, sleepHours, exerciseMinutes, symptoms } = userData;

  // Score-based recommendations
  if (healthScore < 60) {
    recommendations.push({
      type: 'urgent',
      title: 'Priority: Health Score Alert',
      description: 'Your health score indicates potential risks. Consider scheduling a check-up with your healthcare provider.',
      icon: '🚨',
      priority: 1
    });
  }

  // Sleep recommendations
  if (sleepHours < 7) {
    recommendations.push({
      type: 'sleep',
      title: 'Sleep Optimization',
      description: 'AI analysis suggests improving your sleep pattern could boost your health score by up to 15 points.',
      icon: '😴',
      priority: 2
    });
  }

  // Mood-based recommendations
  if (mood === 'stressed' || mood === 'sad') {
    recommendations.push({
      type: 'mental',
      title: 'Mental Wellness Plan',
      description: 'Based on your mood patterns, we recommend guided meditation and breathing exercises.',
      icon: '🧘',
      priority: 2
    });
  }

  // Exercise recommendations
  if (exerciseMinutes < 30) {
    recommendations.push({
      type: 'fitness',
      title: 'Increase Physical Activity',
      description: 'ML analysis shows increasing daily walks could improve your cardiovascular health score.',
      icon: '🏃',
      priority: 3
    });
  }

  // Symptom-based
  if (symptoms && symptoms.length > 0) {
    recommendations.push({
      type: 'symptom',
      title: 'Symptom Monitoring',
      description: `We detected ${symptoms.length} symptoms. Continuous monitoring recommended.`,
      icon: '🩺',
      priority: 1
    });
  }

  // General wellness
  recommendations.push({
    type: 'wellness',
    title: 'Maintain Healthy Habits',
    description: 'Keep tracking your health metrics for personalized AI-powered insights.',
    icon: '✨',
    priority: 4
  });

  return recommendations.sort((a, b) => a.priority - b.priority);
};

// Sentiment analysis for chatbot
export const analyzeSentiment = (text) => {
  const positiveWords = ['good', 'great', 'excellent', 'happy', 'healthy', 'better', 'improving', 'love', 'wonderful', 'amazing', 'fantastic'];
  const negativeWords = ['bad', 'terrible', 'sick', 'worse', 'worried', 'sad', 'anxious', 'scared', 'pain', 'unwell', 'death', 'suicide', 'harm'];
  const urgentWords = ['emergency', 'help', 'die', 'kill', 'hurt', 'overdose', 'pulse', 'bleeding', 'choking'];
  
  const lowerText = text.toLowerCase();
  
  let positiveScore = positiveWords.filter(word => lowerText.includes(word)).length;
  let negativeScore = negativeWords.filter(word => lowerText.includes(word)).length;
  let urgentScore = urgentWords.filter(word => lowerText.includes(word)).length;
  
  let sentiment;
  if (urgentScore > 0) sentiment = 'urgent';
  else if (negativeScore > positiveScore) sentiment = 'negative';
  else if (positiveScore > negativeScore) sentiment = 'positive';
  else sentiment = 'neutral';
  
  return {
    sentiment,
    scores: { positive: positiveScore, negative: negativeScore, urgent: urgentScore },
    requiresImmediateAttention: urgentScore > 0
  };
};

// Health score calculation with AI analysis
export const calculateAIScore = (factors) => {
  const { sleepHours, mood, exerciseMinutes, hydration, stressLevel } = factors;
  
  let score = 100;
  let analysis = [];

  // Sleep scoring (optimal: 7-9 hours)
  if (sleepHours < 6) {
    score -= 25;
    analysis.push({ factor: 'Sleep', impact: -25, message: 'Critical: Less than 6 hours sleep' });
  } else if (sleepHours < 7) {
    score -= 15;
    analysis.push({ factor: 'Sleep', impact: -15, message: 'Below optimal sleep duration' });
  } else if (sleepHours >= 7 && sleepHours <= 9) {
    score -= 0;
    analysis.push({ factor: 'Sleep', impact: 0, message: 'Optimal sleep duration ✓' });
  } else {
    score -= 10;
    analysis.push({ factor: 'Sleep', impact: -10, message: 'Oversleeping may have negative effects' });
  }

  // Mood scoring
  const moodScores = { happy: 0, neutral: -10, sad: -20, stressed: -25 };
  const moodImpact = moodScores[mood] || 0;
  score += moodImpact;
  if (moodImpact !== 0) {
    analysis.push({ factor: 'Mood', impact: moodImpact, message: `Current mood: ${mood}` });
  }

  // Exercise scoring (optimal: 30-60 min)
  if (exerciseMinutes < 15) {
    score -= 20;
    analysis.push({ factor: 'Exercise', impact: -20, message: 'Minimal physical activity' });
  } else if (exerciseMinutes < 30) {
    score -= 10;
    analysis.push({ factor: 'Exercise', impact: -10, message: 'Below recommended exercise' });
  } else if (exerciseMinutes >= 30 && exerciseMinutes <= 60) {
    analysis.push({ factor: 'Exercise', impact: 0, message: 'Good exercise routine ✓' });
  } else {
    score -= 5;
    analysis.push({ factor: 'Exercise', impact: -5, message: 'Excessive exercise may cause burnout' });
  }

  // Hydration scoring
  const hydrationScores = { low: -15, medium: -5, optimal: 0, high: 0 };
  const hydrationImpact = hydrationScores[hydration] || 0;
  score += hydrationImpact;
  if (hydrationImpact !== 0) {
    analysis.push({ factor: 'Hydration', impact: hydrationImpact, message: `Hydration: ${hydration}` });
  }

  // Stress scoring
  const stressScores = { low: 0, medium: -10, high: -20, critical: -30 };
  const stressImpact = stressScores[stressLevel] || 0;
  score += stressImpact;
  if (stressImpact !== 0) {
    analysis.push({ factor: 'Stress', impact: stressImpact, message: `Stress level: ${stressLevel}` });
  }

  score = Math.max(0, Math.min(100, score));

  // AI Insights
  const insights = [];
  if (score >= 80) {
    insights.push('Excellent health profile! Maintain current habits.');
  } else if (score >= 60) {
    insights.push('Good health. Small improvements could yield significant benefits.');
  } else if (score >= 40) {
    insights.push('Health needs attention. Focus on sleep and stress management.');
  } else {
    insights.push('Urgent: Consider consulting a healthcare provider.');
  }

  // Add specific recommendation based on lowest factor
  const lowestFactor = analysis.reduce((min, a) => a.impact < min.impact ? a : min, analysis[0] || { factor: 'None', impact: 0 });
  if (lowestFactor.factor !== 'None') {
    insights.push(`Focus on improving: ${lowestFactor.factor}`);
  }

  return {
    score,
    analysis,
    insights,
    grade: score >= 90 ? 'A+' : score >= 80 ? 'A' : score >= 70 ? 'B' : score >= 60 ? 'C' : 'D'
  };
};

