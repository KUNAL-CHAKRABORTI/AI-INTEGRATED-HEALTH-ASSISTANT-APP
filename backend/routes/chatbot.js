const express = require('express');
const axios = require('axios');
const router = express.Router();

const GROQ_API_KEY = process.env.GROQ_API_KEY;

// System prompt for Anaya
const SYSTEM_PROMPT = "You are Anaya, a friendly and caring AI health assistant. Provide simple health guidance, avoid diagnosis, and remind users to consult a doctor for serious symptoms.";

// Specific health advice rules
const healthAdviceRules = {
  fever: [
    "For fever, I recommend staying hydrated by drinking plenty of water. Rest is essential - avoid strenuous activities. If the fever persists above 102°F (39°C) for more than 24 hours, please consult a healthcare professional.",
    "For fever: Drink lots of fluids, get plenty of rest, and consider taking over-the-counter fever reducers. Seek medical attention if fever exceeds 103°F or lasts more than 3 days.",
    "Fever can be a sign of infection. Stay hydrated, rest in a comfortable position, and monitor your temperature. Contact a doctor if it persists or worsens."
  ],
  stress: [
    "For stress relief, try deep breathing exercises: inhale for 4 counts, hold for 4, exhale for 4. This activates your body's relaxation response.",
    "Stress management tip: Practice the 4-7-8 breathing technique. Inhale for 4 seconds, hold for 7, exhale for 8. Repeat 3-4 times to calm your nervous system.",
    "For stress, I recommend taking short breaks throughout your day, practicing mindfulness, and engaging in light physical activity like walking."
  ],
  headache: [
    "For headache, rest in a quiet, dark room and stay hydrated. Over-the-counter pain relievers can help, but avoid overuse. If headaches are frequent, consult a doctor.",
    "Headache relief: Drink water (dehydration is a common cause), rest your eyes, and try applying a cold compress to your forehead. Avoid screens for a while.",
    "For headaches, try resting in a comfortable position, staying hydrated, and gentle neck stretches. If it's a migraine or persists, seek medical advice."
  ]
};

// General chatbot responses
const chatbotResponses = {
  greeting: [
    "Hello! I'm your AI Health Assistant. How can I help you today?",
    "Hi there! What health concerns can I assist you with?",
    "Welcome! How can I help you with your health today?"
  ],
  general: [
    "I'd recommend consulting with a healthcare professional for a proper diagnosis.",
    "It's important to maintain a healthy lifestyle with balanced nutrition and regular exercise.",
    "Make sure you're staying hydrated and getting enough sleep each night.",
    "Regular check-ups with your doctor are important for maintaining good health."
  ],
  symptoms: [
    "Could you describe your symptoms in more detail?",
    "How long have you been experiencing these symptoms?",
    "On a scale of 1-10, how severe is your discomfort?",
    "Have you noticed any triggers that make the symptoms worse?"
  ],
  diet: [
    "A balanced diet includes fruits, vegetables, lean proteins, and whole grains.",
    "Try to limit processed foods and added sugars.",
    "Staying hydrated is key - aim for 8 glasses of water daily.",
    "Consider consulting a nutritionist for personalized dietary advice."
  ],
  exercise: [
    "Aim for at least 150 minutes of moderate exercise per week.",
    "Start slowly if you're new to exercise and gradually increase intensity.",
    "Both cardio and strength training are important for overall health.",
    "Remember to warm up before and cool down after exercise."
  ],
  mental: [
    "Taking care of your mental health is just as important as physical health.",
    "Consider practicing mindfulness or meditation for stress relief.",
    "Don't hesitate to talk to a mental health professional if needed.",
    "Social connections are important for mental wellbeing."
  ],
  emergency: [
    "If you're experiencing a medical emergency, please call emergency services immediately.",
    "For urgent medical concerns, please seek immediate medical attention.",
    "I'm an AI assistant, but I cannot replace professional medical advice."
  ],
  default: [
    "I understand. Could you provide more details about your concern?",
    "That's an interesting question. Let me help you find more information.",
    "I'd be happy to help you with that. Can you give me more context?"
  ]
};

// Core handler that will try Groq when available, otherwise fall back to rule-based responses
const handleChatMessage = async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Please provide a message' });
  }

  const lowerMessage = message.toLowerCase();
  let category = 'default';

  // Small helper to pick existing rule-based reply
  const pickRuleReply = () => {
    if (lowerMessage.includes('fever')) {
      category = 'fever';
      return healthAdviceRules.fever[Math.floor(Math.random() * healthAdviceRules.fever.length)];
    }
    if (lowerMessage.includes('stress')) {
      category = 'stress';
      return healthAdviceRules.stress[Math.floor(Math.random() * healthAdviceRules.stress.length)];
    }
    if (lowerMessage.includes('headache') || lowerMessage.includes('head pain')) {
      category = 'headache';
      return healthAdviceRules.headache[Math.floor(Math.random() * healthAdviceRules.headache.length)];
    }

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      category = 'greeting';
    } else if (lowerMessage.includes('symptom') || lowerMessage.includes('pain') || lowerMessage.includes('feel')) {
      category = 'symptoms';
    } else if (lowerMessage.includes('diet') || lowerMessage.includes('food') || lowerMessage.includes('eat') || lowerMessage.includes('nutrition')) {
      category = 'diet';
    } else if (lowerMessage.includes('exercise') || lowerMessage.includes('workout') || lowerMessage.includes('fitness') || lowerMessage.includes('run')) {
      category = 'exercise';
    } else if (lowerMessage.includes('mental') || lowerMessage.includes('anxiety') || lowerMessage.includes('depression') || lowerMessage.includes('mood')) {
      category = 'mental';
    } else if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent') || lowerMessage.includes('severe')) {
      category = 'emergency';
    } else if (lowerMessage.includes('help') || lowerMessage.includes('advice') || lowerMessage.includes('suggest')) {
      category = 'general';
    }

    const responses = chatbotResponses[category] || chatbotResponses.default;
    return responses[Math.floor(Math.random() * responses.length)];
  };

  // If GROQ key exists, attempt to call Groq API
  if (GROQ_API_KEY) {
    try {
      const payload = {
        model: 'llama-3.1-8b-instant',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: message }
        ]
      };

      const groqResp = await axios.post('https://api.groq.com/openai/v1/chat/completions', payload, {
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        timeout: 15000
      });

      // Try expected OpenAI-like response shape: choices[0].message.content
      let botText = null;
      if (groqResp && groqResp.data && Array.isArray(groqResp.data.choices) && groqResp.data.choices[0]) {
        botText = groqResp.data.choices[0].message?.content || groqResp.data.choices[0].text || null;
      }

      if (botText) {
        return res.json({ userMessage: message, botResponse: botText, category: 'ai' });
      }
    } catch (err) {
      // Improved error logging for debugging Groq integration
      console.error('Groq API error:', err.response?.data || err.message);
      console.error('Groq request failed; falling back to rule-based responses.');
      // Fall through to rule-based reply
    }
  } else {
    console.log('GROQ_API_KEY not set; using rule-based chatbot fallback.');
  }

  // Fallback to the original rule-based logic
  const reply = pickRuleReply();
  return res.json({ userMessage: message, botResponse: reply, category });
};

// Mount the handler on /message for compatibility
router.post('/message', handleChatMessage);

module.exports = router;
module.exports.handleChatMessage = handleChatMessage;

