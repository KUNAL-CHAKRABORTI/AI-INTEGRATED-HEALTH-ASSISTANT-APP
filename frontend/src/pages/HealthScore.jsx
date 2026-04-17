import { useState } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';
import { calculateAIScore, predictHealthRisk } from '../services/aiService';

const HealthScore = () => {
  const [formData, setFormData] = useState({
    age: '',
    bmi: '',
    sleepHours: '',
    exerciseMinutes: '',
    waterIntake: '',
    stressLevel: '5',
    moodScore: '5'
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tips, setTips] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateScore = async () => {
    setLoading(true);
    setIsAnalyzing(true);
    
    setTimeout(async () => {
      try {
        const response = await api.post('/api/healthscore/calculate', {
          age: parseInt(formData.age),
          bmi: parseFloat(formData.bmi),
          sleepHours: parseFloat(formData.sleepHours),
          exerciseMinutes: parseInt(formData.exerciseMinutes),
          waterIntake: parseInt(formData.waterIntake),
          stressLevel: parseInt(formData.stressLevel),
          moodScore: parseInt(formData.moodScore)
        });
        setResult(response.data);
      } catch (error) {
        calculateAIScoreWithAI();
      }
      
      setLoading(false);
      setIsAnalyzing(false);
    }, 1000);
  };

  const calculateAIScoreWithAI = () => {
    let hydration = 'medium';
    const waterGlasses = parseInt(formData.waterIntake) || 0;
    if (waterGlasses >= 8) hydration = 'optimal';
    else if (waterGlasses >= 4) hydration = 'medium';
    else hydration = 'low';

    const stressLevelInt = parseInt(formData.stressLevel);
    let stressLevel = 'low';
    if (stressLevelInt <= 3) stressLevel = 'low';
    else if (stressLevelInt <= 6) stressLevel = 'medium';
    else if (stressLevelInt <= 8) stressLevel = 'high';
    else stressLevel = 'critical';

    const moodScoreInt = parseInt(formData.moodScore);
    let mood = 'neutral';
    if (moodScoreInt >= 8) mood = 'happy';
    else if (moodScoreInt >= 5) mood = 'neutral';
    else if (moodScoreInt >= 3) mood = 'sad';
    else mood = 'stressed';

    const aiScoreResult = calculateAIScore({
      sleepHours: parseFloat(formData.sleepHours) || 7,
      mood: mood,
      exerciseMinutes: parseInt(formData.exerciseMinutes) || 0,
      hydration: hydration,
      stressLevel: stressLevel
    });

    const riskPrediction = predictHealthRisk({
      sleepHours: parseFloat(formData.sleepHours) || 7,
      mood: mood,
      hasSymptoms: false,
      hasFever: false,
      age: parseInt(formData.age) || 30,
      exerciseMinutes: parseInt(formData.exerciseMinutes) || 0
    });

    const bmi = parseFloat(formData.bmi);
    let scores = {};
    
    if (bmi >= 18.5 && bmi <= 24.9) scores.bmi = 100;
    else if (bmi < 18.5) scores.bmi = Math.max(0, 100 - (18.5 - bmi) * 10);
    else scores.bmi = Math.max(0, 100 - (bmi - 24.9) * 5);

    const sleep = parseFloat(formData.sleepHours) || 7;
    if (sleep >= 7 && sleep <= 9) scores.sleep = 100;
    else if (sleep < 7) scores.sleep = Math.max(0, 100 - (7 - sleep) * 15);
    else scores.sleep = Math.max(0, 100 - (sleep - 9) * 10);

    scores.exercise = Math.min(100, ((parseInt(formData.exerciseMinutes) || 0) / 150) * 100);
    scores.water = Math.min(100, ((parseInt(formData.waterIntake) || 0) / 8) * 100);
    scores.stress = Math.max(0, (10 - (parseInt(formData.stressLevel) || 5)) * 10);
    scores.mood = (parseInt(formData.moodScore) || 5) * 10;

    const overallScore = aiScoreResult.score;
    
    let category;
    if (overallScore >= 80) category = 'Excellent';
    else if (overallScore >= 60) category = 'Good';
    else if (overallScore >= 40) category = 'Fair';
    else category = 'Needs Work';

    const recommendation = aiScoreResult.insights.join(' ');

    setResult({ 
      overallScore, 
      category, 
      recommendation, 
      individualScores: scores,
      aiInsights: aiScoreResult.insights,
      aiGrade: aiScoreResult.grade,
      riskPrediction: riskPrediction
    });
    
    setAiAnalysis(aiScoreResult);
  };

  const fetchTips = async () => {
    try {
      const response = await api.get('/api/healthscore/tips');
      setTips(response.data);
    } catch (error) {
      setTips({ Sleep: ['Maintain consistent sleep schedule', 'Avoid screens before bed'], Exercise: ['150min weekly exercise', 'Include strength training'], Nutrition: ['Eat balanced meals', 'Stay hydrated'], Mental: ['Practice mindfulness', 'Take breaks'], Hydration: ['Drink 8 glasses daily', 'Start morning with water'] });
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    if (score >= 40) return '#f97316';
    return '#ef4444';
  };

  const getCategoryGradient = (category) => {
    if (category === 'Excellent') return 'from-green-500 to-emerald-500';
    if (category === 'Good') return 'from-blue-500 to-cyan-500';
    if (category === 'Fair') return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-rose-900/90 via-pink-900/80 to-purple-900/90 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&h=400&fit=crop" 
          alt="Health Score" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 p-8">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">❤️</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">AI Health Score Calculator</h1>
              <p className="text-pink-200 text-lg ml-2">Machine Learning Powered Health Analysis</p>
            </div>
          </div>
        </div>
      </motion.div>

      {isAnalyzing && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-cyan-600/20 backdrop-blur-xl rounded-xl border border-purple-500/30 p-4"
        >
          <div className="flex items-center gap-3">
            <svg className="animate-spin h-5 w-5 text-purple-400" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-purple-300">AI is analyzing your health data...</span>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl"
        >
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-8 bg-gradient-to-b from-rose-400 to-pink-500 rounded-full"></span>
            Enter Your Details
            <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full ml-2">AI Enhanced</span>
          </h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Years"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:bg-white/10 transition-all backdrop-blur"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">BMI</label>
                <input
                  type="number"
                  name="bmi"
                  value={formData.bmi}
                  onChange={handleChange}
                  placeholder="e.g., 24.5"
                  step="0.1"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:bg-white/10 transition-all backdrop-blur"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Sleep Hours (per night)</label>
              <input
                type="number"
                name="sleepHours"
                value={formData.sleepHours}
                onChange={handleChange}
                placeholder="Hours"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:bg-white/10 transition-all backdrop-blur"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Exercise Minutes (per week)</label>
              <input
                type="number"
                name="exerciseMinutes"
                value={formData.exerciseMinutes}
                onChange={handleChange}
                placeholder="Minutes"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:bg-white/10 transition-all backdrop-blur"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Water Intake (glasses per day)</label>
              <input
                type="number"
                name="waterIntake"
                value={formData.waterIntake}
                onChange={handleChange}
                placeholder="Glasses"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:bg-white/10 transition-all backdrop-blur"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Stress Level (1 = Low, 10 = High)</label>
              <input
                type="range"
                name="stressLevel"
                min="1"
                max="10"
                value={formData.stressLevel}
                onChange={handleChange}
                className="w-full cursor-pointer accent-pink-500"
              />
              <p className="text-center text-pink-400 font-bold mt-1">{formData.stressLevel}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Mood Score (1 = Low, 10 = High)</label>
              <input
                type="range"
                name="moodScore"
                min="1"
                max="10"
                value={formData.moodScore}
                onChange={handleChange}
                className="w-full cursor-pointer accent-pink-500"
              />
              <p className="text-center text-pink-400 font-bold mt-1">{formData.moodScore}</p>
            </div>

            <motion.button
              onClick={calculateScore}
              disabled={loading || !formData.age || !formData.bmi}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-pink-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  AI Calculating...
                </>
              ) : (
                '🤖 Calculate with AI'
              )}
            </motion.button>
          </div>
        </motion.div>

        <div className="space-y-6">
          {result ? (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-8 bg-gradient-to-b from-green-400 to-cyan-500 rounded-full"></span>
                Your AI Health Score
              </h3>
              <div className="flex items-center justify-center mb-6">
                <div className="relative">
                  <div 
                    className="w-48 h-48 rounded-full flex items-center justify-center text-5xl font-bold"
                    style={{ 
                      background: `conic-gradient(${getScoreColor(result.overallScore)} ${result.overallScore * 3.6}deg, rgba(255,255,255,0.1) 0deg)`,
                    }}
                  >
                    <div className="w-36 h-36 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center flex-col border-4 border-white/10">
                      <span className="text-5xl font-bold bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                        {result.overallScore}
                      </span>
                      <span className="text-sm text-gray-400">/100</span>
                      {result.aiGrade && (
                        <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full mt-1">
                          Grade: {result.aiGrade}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <span className={`inline-block px-6 py-2 rounded-full text-sm font-bold bg-gradient-to-r ${getCategoryGradient(result.category)} text-white shadow-lg`}>
                  {result.category}
                </span>
                {result.riskPrediction && (
                  <p className="text-white/60 text-sm mt-2">
                    AI Risk Assessment: {result.riskPrediction.riskLevel} ({result.riskPrediction.riskScore}%)
                  </p>
                )}
                <p className="text-gray-300 mt-3">{result.recommendation}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl flex items-center justify-center h-64"
            >
              <div className="text-center">
                <span className="text-5xl mb-4 block">🤖</span>
                <p className="text-gray-400">Enter your details and click calculate</p>
                <p className="text-purple-400 text-sm mt-2">AI will analyze your health data</p>
              </div>
            </motion.div>
          )}

          {result && aiAnalysis && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span>🤖</span> AI Factor Analysis
              </h3>
              <div className="space-y-3">
                {aiAnalysis.analysis.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-gray-300">{item.factor}</span>
                    <div className="text-right">
                      <span className={`font-bold ${item.impact < 0 ? 'text-red-400' : 'text-green-400'}`}>
                        {item.impact > 0 ? '+' : ''}{item.impact}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              {aiAnalysis.insights && (
                <div className="mt-4 p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
                  <p className="text-purple-300 text-sm font-semibold mb-2">🤖 AI Insights:</p>
                  {aiAnalysis.insights.map((insight, idx) => (
                    <p key={idx} className="text-white/70 text-sm mb-1">• {insight}</p>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {result && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl"
            >
              <h3 className="text-lg font-bold text-white mb-4">Individual Scores</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'BMI', score: result.individualScores.bmi, color: 'from-blue-500 to-cyan-500' },
                  { label: 'Sleep', score: result.individualScores.sleep, color: 'from-purple-500 to-pink-500' },
                  { label: 'Exercise', score: result.individualScores.exercise, color: 'from-green-500 to-emerald-500' },
                  { label: 'Water', score: result.individualScores.water, color: 'from-cyan-500 to-blue-500' },
                  { label: 'Stress', score: result.individualScores.stress, color: 'from-red-500 to-orange-500' },
                  { label: 'Mood', score: result.individualScores.mood, color: 'from-yellow-500 to-amber-500' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/5 rounded-xl p-3 border border-white/10">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-300">{item.label}</span>
                      <span className="text-sm font-bold text-white">{Math.round(item.score)}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div 
                        className={`bg-gradient-to-r ${item.color} h-2 rounded-full transition-all`} 
                        style={{ width: `${item.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="w-2 h-8 bg-gradient-to-b from-amber-400 to-orange-500 rounded-full"></span>
            Health Tips
            <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full">AI Generated</span>
          </h2>
          <motion.button
            onClick={fetchTips}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-medium shadow-lg"
          >
            Get Tips
          </motion.button>
        </div>
        
        {tips ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {Object.entries(tips).map(([category, categoryTips], idx) => (
              <motion.div 
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-white/10 to-white/5 rounded-xl p-4 border border-white/10 hover:shadow-lg hover:shadow-amber-500/20 transition-all"
              >
                <h4 className="font-bold text-white capitalize mb-2 flex items-center gap-2">
                  <span className="text-lg">{['🌙', '🏃', '🥗', '🧘', '💧'][idx]}</span> {category}
                </h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  {categoryTips.slice(0, 2).map((tip, i) => (
                    <li key={i} className="flex items-start gap-1">
                      <span className="text-green-400">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-8">Click "Get Tips" to load AI health tips</p>
        )}
      </motion.div>
    </div>
  );
};

export default HealthScore;

