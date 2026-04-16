const express = require('express');
const router = express.Router();
const symptomData = require('../data/symptom-disease.json');

// Get all symptoms
router.get('/symptoms', (req, res) => {
  const symptoms = [...new Set(symptomData.flatMap(item => item.symptoms))];
  res.json(symptoms);
});

// Check symptoms and get possible conditions
router.post('/check', (req, res) => {
  const { symptoms } = req.body;
  
  if (!symptoms || !Array.isArray(symptoms)) {
    return res.status(400).json({ error: 'Please provide an array of symptoms' });
  }

  const results = symptomData.filter(disease => 
    disease.symptoms.some(s => symptoms.includes(s))
  );

  // Calculate match percentage
  const resultsWithMatch = results.map(disease => {
    const matchedSymptoms = disease.symptoms.filter(s => symptoms.includes(s));
    const matchPercentage = Math.round((matchedSymptoms.length / disease.symptoms.length) * 100);
    return {
      ...disease,
      matchedSymptoms,
      matchPercentage
    };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);

  // Collect unique suggested medicines from top 3 matches
  const suggestedMedicinesSet = new Set();
  resultsWithMatch.slice(0,3).forEach(condition => {
    if (condition.recommendedMedicines) {
      condition.recommendedMedicines.forEach(med => {
        suggestedMedicinesSet.add(JSON.stringify(med));
      });
    }
  });
  const suggestedMedicines = Array.from(suggestedMedicinesSet).map(str => JSON.parse(str));

  res.json({
    inputSymptoms: symptoms,
    possibleConditions: resultsWithMatch,
    suggestedMedicines
  });
});

module.exports = router;

