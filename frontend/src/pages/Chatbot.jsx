import ChatUI from '../components/ChatUI';
import { motion } from 'framer-motion';
import SparkleBackground from '../components/SparkleBackground';
import { useEffect, useRef } from 'react';

const Chatbot = () => {
  const suggestedQuestions = [
    { question: "What are some tips for better sleep?", category: "Sleep", icon: "🌙" },
    { question: "How much water should I drink daily?", category: "Nutrition", icon: "💧" },
    { question: "What foods should I avoid?", category: "Diet", icon: "🥗" },
    { question: "How much exercise do I need?", category: "Fitness", icon: "🏃" },
    { question: "How can I reduce stress?", category: "Mental Health", icon: "🧘" },
    { question: "What are signs of good mental health?", category: "Wellness", icon: "💜" }
  ];

  const healthCategories = [
    { name: "Nutrition", icon: "🥗", color: "from-green-500 to-emerald-600", tips: ["Eat balanced meals", "Stay hydrated", "Limit processed foods"] },
    { name: "Fitness", icon: "🏃", color: "from-blue-500 to-cyan-600", tips: ["150min exercise/week", "Daily walking", "Stretch regularly"] },
    { name: "Sleep", icon: "😴", color: "from-purple-500 to-pink-600", tips: ["7-9 hours sleep", "Consistent schedule", "Avoid screens before bed"] },
    { name: "Mental Health", icon: "🧠", color: "from-amber-500 to-orange-600", tips: ["Practice mindfulness", "Connect with others", "Take breaks"] }
  ];

  const handleQuestionClick = (question) => {
    const event = new CustomEvent('sendMessage', { detail: question });
    window.dispatchEvent(event);
  };

  const chatWrapperRef = useRef(null);

  useEffect(() => {
    // Tweak the embedded ChatUI DOM to reflect Anaya's name and placeholder without altering the component file
    const el = chatWrapperRef.current;
    if (!el) return;

    // Update input placeholder
    const input = el.querySelector('input[type="text"]');
    if (input) {
      input.placeholder = 'Ask Anaya about your health...';
    }

    // Replace visible assistant name in header to 'Anaya'
    const headers = el.querySelectorAll('h3, h1, h2');
    headers.forEach(h => {
      if (h.textContent && h.textContent.includes('AI Health Assistant')) {
        h.textContent = h.textContent.replace(/AI Health Assistant/gi, 'Anaya');
      }
    });
  }, []);

  return (
    <div className="space-y-6 min-h-screen relative">
      {/* Sparkle Background */}
      <SparkleBackground />

      {/* Dark overlay for better readability */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900/80 via-purple-900/70 to-indigo-900/80 z-0"></div>

      <div className="relative z-10 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 rounded-2xl shadow-2xl p-8"
        >
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">💬</span>
            </div>
            <h1 className="text-3xl font-bold text-white">AI Health Chatbot</h1>
          </div>
          <p className="text-purple-200 text-lg ml-2">Ask any health-related questions and get instant answers</p>

        </motion.div>

        <div className="rounded-xl border border-yellow-400/30 bg-yellow-500/10 p-4 text-yellow-100 text-sm">
          ⚠️ This AI gives general health guidance only. It is not a replacement for a doctor.
          For emergencies, contact local emergency services immediately.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3 h-full"
            ref={chatWrapperRef}
          >
            <ChatUI />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl shadow-lg p-4 text-white">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
                <span className="font-semibold">AI Assistant Online</span>
              </div>
              <p className="text-white/80 text-sm mt-1">Always ready to help!</p>
            </div>

            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-4 shadow-2xl">
              <h3 className="text-lg font-bold text-white mb-3">Health Categories</h3>
              <div className="space-y-2">
                {healthCategories.map((cat, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleQuestionClick(`Tell me about ${cat.name.toLowerCase()} health tips`)}
                    className={`w-full p-3 bg-gradient-to-r ${cat.color} rounded-xl text-white text-left flex items-center gap-3 shadow-md hover:shadow-lg transition-all`}
                  >
                    <span className="text-2xl">{cat.icon}</span>
                    <span className="font-medium">{cat.name}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-900/60 to-purple-900/60 backdrop-blur-xl rounded-2xl border border-white/10 p-4 shadow-2xl">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span>💎</span> Did You Know?
              </h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Drinking water before meals can help with weight management and improve digestion.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl"
        >
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full"></span>
            Popular Questions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {suggestedQuestions.map((item, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleQuestionClick(item.question)}
                className="p-4 bg-gradient-to-br from-white/10 to-white/5 hover:from-purple-500/20 hover:to-pink-500/20 rounded-xl text-left border border-white/10 hover:border-purple-500/30 transition-all group"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{item.icon}</span>
                  <p className="text-sm text-gray-200 group-hover:text-white font-medium">{item.question}</p>
                </div>
                <span className="text-xs text-purple-400 group-hover:text-purple-300">{item.category}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {healthCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-5 shadow-2xl hover:shadow-purple-500/20 transition-all"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${cat.color} rounded-xl flex items-center justify-center text-2xl mb-3 shadow-md`}>
                {cat.icon}
              </div>
              <h4 className="font-bold text-white mb-2">{cat.name}</h4>
              <ul className="space-y-1">
                {cat.tips.map((tip, tipIdx) => (
                  <li key={tipIdx} className="text-sm text-gray-400 flex items-start gap-1">
                    <span className="text-green-400 mt-0.5">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 rounded-2xl shadow-2xl p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Ready to Improve Your Health?</h3>
              <p className="text-white/80 text-sm">Chat with our AI to get general health guidance</p>
            </div>
            <motion.button
              onClick={() => handleQuestionClick("Give me a comprehensive health assessment")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white text-purple-600 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Get Started →
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Chatbot;

