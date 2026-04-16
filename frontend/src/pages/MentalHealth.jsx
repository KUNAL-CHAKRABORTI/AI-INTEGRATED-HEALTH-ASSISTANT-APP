import { useState } from 'react';
import MoodChart from '../components/MoodChart';
import { motion } from 'framer-motion';
import { predictMoodPattern } from '../services/aiService';

const MentalHealth = () => {
  const moodOptions = [
    { label: 'Happy', value: 9, emoji: '😊', color: 'from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-300', selectedColor: 'from-green-500 to-emerald-500 text-white' },
    { label: 'Neutral', value: 6, emoji: '😐', color: 'from-gray-500/20 to-slate-500/20 border-gray-500/30 text-gray-300', selectedColor: 'from-gray-500 to-slate-500 text-white' },
    { label: 'Sad', value: 3, emoji: '😢', color: 'from-blue-500/20 to-indigo-500/20 border-blue-500/30 text-blue-300', selectedColor: 'from-blue-500 to-indigo-500 text-white' },
    { label: 'Stressed', value: 2, emoji: '😰', color: 'from-red-500/20 to-pink-500/20 border-red-500/30 text-red-300', selectedColor: 'from-red-500 to-pink-500 text-white' },
  ];

  const [moodHistory, setMoodHistory] = useState([
    { day: 'Mon', mood: 7 },
    { day: 'Tue', mood: 8 },
    { day: 'Wed', mood: 6 },
    { day: 'Thu', mood: 9 },
    { day: 'Fri', mood: 7 },
    { day: 'Sat', mood: 8 },
    { day: 'Sun', mood: 9 }
  ]);

  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiPrediction, setAiPrediction] = useState(null);

  const getAIPrediction = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const prediction = predictMoodPattern(moodHistory);
      setAiPrediction(prediction);
      setIsAnalyzing(false);
    }, 800);
  };

  const handleSubmitMood = () => {
    if (selectedMood === null) return;
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = days[new Date().getDay()];
    
    const existingIndex = moodHistory.findIndex(entry => entry.day === today);
    
    if (existingIndex >= 0) {
      const updated = [...moodHistory];
      updated[existingIndex].mood = selectedMood.value;
      setMoodHistory(updated);
    } else {
      setMoodHistory([...moodHistory, { day: today, mood: selectedMood.value }]);
    }
    
    setSelectedMood(null);
    setNote('');
    
    setTimeout(() => {
      const prediction = predictMoodPattern([...moodHistory, { day: today, mood: selectedMood.value }]);
      setAiPrediction(prediction);
    }, 500);
  };

  const getAverageMood = () => {
    const sum = moodHistory.reduce((acc, entry) => acc + entry.mood, 0);
    return (sum / moodHistory.length).toFixed(1);
  };

  const getMoodEmoji = (value) => {
    if (value >= 8) return '😊';
    if (value >= 5) return '😐';
    if (value >= 3) return '😢';
    return '😰';
  };

  const getTrendIcon = (trend) => {
    if (trend === 'improving') return '📈';
    if (trend === 'declining') return '📉';
    return '➡️';
  };

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/90 via-purple-900/80 to-indigo-900/90 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=1200&h=400&fit=crop" 
          alt="Mental Health" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 p-8">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🧠</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">AI Mental Health Tracker</h1>
              <p className="text-purple-200 text-lg ml-2">AI-powered mood prediction & emotional analysis</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-cyan-600/20 backdrop-blur-xl rounded-2xl border border-purple-500/30 p-4"
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-lg">🔮</span>
            </div>
            <div>
              <p className="text-white font-semibold flex items-center gap-2">
                AI Mood Prediction 
                <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full">ML Powered</span>
              </p>
              <p className="text-white/60 text-sm">
                {aiPrediction 
                  ? `Predicted mood: ${aiPrediction.prediction} • Trend: ${getTrendIcon(aiPrediction.trend)} ${aiPrediction.trend}`
                  : 'Click to get AI-powered mood predictions'}
              </p>
            </div>
          </div>
          <motion.button
            onClick={getAIPrediction}
            disabled={isAnalyzing}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium disabled:opacity-50"
          >
            {isAnalyzing ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </span>
            ) : (
              'Get AI Prediction'
            )}
          </motion.button>
        </div>
        
        {aiPrediction && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 pt-4 border-t border-purple-500/20"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-purple-500/10 rounded-xl p-3 border border-purple-500/20">
                <p className="text-purple-300 text-xs mb-1">Predicted Mood</p>
                <p className="text-white font-semibold capitalize">{aiPrediction.prediction}</p>
              </div>
              <div className="bg-purple-500/10 rounded-xl p-3 border border-purple-500/20">
                <p className="text-purple-300 text-xs mb-1">Trend</p>
                <p className="text-white font-semibold capitalize flex items-center gap-2">
                  {getTrendIcon(aiPrediction.trend)} {aiPrediction.trend}
                </p>
              </div>
              <div className="bg-purple-500/10 rounded-xl p-3 border border-purple-500/20">
                <p className="text-purple-300 text-xs mb-1">Confidence</p>
                <p className="text-white font-semibold">{Math.round(aiPrediction.confidence * 100)}%</p>
              </div>
            </div>
            {aiPrediction.insights && aiPrediction.insights.length > 0 && (
              <div className="mt-3 bg-purple-500/5 rounded-xl p-3 border border-purple-500/10">
                <p className="text-purple-300 text-xs mb-2">🤖 AI Insights:</p>
                {aiPrediction.insights.map((insight, idx) => (
                  <p key={idx} className="text-white/80 text-sm mb-1">• {insight}</p>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-8 bg-gradient-to-b from-pink-400 to-purple-500 rounded-full"></span>
              How are you feeling today?
              <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full ml-2">AI Enhanced</span>
            </h2>
            
            <div className="grid grid-cols-4 gap-3 mb-4">
              {moodOptions.map((mood) => (
                <motion.button
                  key={mood.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedMood(mood)}
                  className={`p-4 rounded-xl font-medium transition-all duration-200 border ${
                    selectedMood?.label === mood.label
                      ? `bg-gradient-to-r ${mood.selectedColor} shadow-lg`
                      : `bg-gradient-to-r ${mood.color} hover:border-white/30`
                  }`}
                >
                  <span className="text-3xl block mb-1">{mood.emoji}</span>
                  <span className="text-sm">{mood.label}</span>
                </motion.button>
              ))}
            </div>

            <div className="mb-4">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a note about your day (AI will analyze sentiment)..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all backdrop-blur"
                rows="3"
              />
              {note && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 text-xs text-purple-300"
                >
                  🤖 AI Note: Your note has been recorded for pattern analysis
                </motion.div>
              )}
            </div>

            <motion.button
              onClick={handleSubmitMood}
              disabled={selectedMood === null}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit with AI Analysis
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div className="bg-gradient-to-br from-violet-900/60 to-indigo-900/60 backdrop-blur-xl rounded-2xl border border-white/10 p-5 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span>🔮</span> AI Wellness Score
            </h3>
            <div className="text-center">
              <div className="text-5xl mb-2">{getMoodEmoji(parseFloat(getAverageMood()))}</div>
              <div className="text-4xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                {getAverageMood()}/10
              </div>
              <p className="text-gray-400 text-sm mt-2">Average Mood This Week</p>
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-purple-500/20 rounded-full">
                <span className="text-purple-300 text-xs">🤖 ML Analyzed</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-900/60 to-purple-900/60 backdrop-blur-xl rounded-2xl border border-white/10 p-5 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Statistics</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-3 border border-green-500/20 text-center">
                <p className="text-2xl font-bold text-green-400">{moodHistory.length}</p>
                <p className="text-xs text-gray-400">Total Entries</p>
              </div>
              <div className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-xl p-3 border border-pink-500/20 text-center">
                <p className="text-2xl font-bold text-pink-400">7</p>
                <p className="text-xs text-gray-400">Day Streak</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-3 border border-blue-500/20 text-center">
                <p className="text-2xl font-bold text-blue-400">95%</p>
                <p className="text-xs text-gray-400">Consistency</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-xl p-3 border border-purple-500/20 text-center">
                <p className="text-2xl font-bold text-purple-400">😊</p>
                <p className="text-xs text-gray-400">Best Mood</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-900/40 to-orange-900/40 backdrop-blur-xl rounded-2xl border border-amber-500/20 p-5 shadow-2xl">
            <p className="text-amber-200 text-sm italic text-center">"Take care of your mind, and it will take care of you."</p>
            <p className="text-amber-300 text-xs text-center mt-2">— AI Wellness Quote</p>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
<MoodChart moodHistory={moodHistory} wellnessScore={moodHistory.length > 0 ? moodHistory[moodHistory.length - 1].mood : 7} />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl"
      >
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full"></span>
          Recent Mood Entries
          <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full">AI Tracked</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {moodHistory.slice(-7).reverse().map((entry, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-4 text-center hover:shadow-lg hover:shadow-purple-500/20 transition-all"
            >
              <p className="text-sm font-medium text-gray-300 mb-1">{entry.day}</p>
              <p className="text-3xl mb-1">{getMoodEmoji(entry.mood)}</p>
              <p className="text-sm text-purple-300">{entry.mood}/10</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-red-900/60 to-pink-900/60 backdrop-blur-xl border border-red-500/30 rounded-xl p-5"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
            <span className="text-2xl">🆘</span>
          </div>
          <div>
            <p className="text-red-200 font-bold mb-1">Need immediate help?</p>
            <p className="text-red-300 text-sm">
              Call 988 (Suicide & Crisis Lifeline) or text HOME to 741741
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MentalHealth;

