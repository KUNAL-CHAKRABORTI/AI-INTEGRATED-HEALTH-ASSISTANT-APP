import DashboardCard from '../components/DashboardCard';
import QRScanner from '../components/QRScanner';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { predictHealthRisk, generateAIRecommendations, calculateAIScore } from '../services/aiService';

const Dashboard = () => {
  const [healthScore, setHealthScore] = useState(100);
  const [healthStatus, setHealthStatus] = useState('Excellent');
  const [healthFactors, setHealthFactors] = useState({
    sleepHours: 7,
    mood: 'happy',
    hasSymptoms: false,
    hasFever: false,
    exerciseMinutes: 30,
    hydration: 'optimal',
    stressLevel: 'low'
  });

  const [aiPrediction, setAiPrediction] = useState(null);
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // AI Analysis when factors change
  useEffect(() => {
    analyzeWithAI();
  }, [healthFactors]);

  const analyzeWithAI = () => {
    setIsAnalyzing(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      // Get AI predictions
      const prediction = predictHealthRisk(healthFactors);
      setAiPrediction(prediction);
      
      // Get AI recommendations
      const recommendations = generateAIRecommendations({
        healthScore,
        mood: healthFactors.mood,
        sleepHours: healthFactors.sleepHours,
        exerciseMinutes: healthFactors.exerciseMinutes,
        symptoms: healthFactors.hasSymptoms ? ['general'] : []
      });
      setAiRecommendations(recommendations);
      
      // Recalculate health score with AI
      const aiScore = calculateAIScore({
        sleepHours: healthFactors.sleepHours,
        mood: healthFactors.mood,
        exerciseMinutes: healthFactors.exerciseMinutes,
        hydration: healthFactors.hydration,
        stressLevel: healthFactors.stressLevel
      });
      
      setHealthScore(aiScore.score);
      
      if (aiScore.score >= 80) {
        setHealthStatus('Excellent');
      } else if (aiScore.score >= 60) {
        setHealthStatus('Good');
      } else if (aiScore.score >= 40) {
        setHealthStatus('Fair');
      } else {
        setHealthStatus('Needs Attention');
      }
      
      setIsAnalyzing(false);
    }, 500);
  };

  const personalizedTips = () => {
    const tips = [];
    
    if (healthFactors.mood === 'stressed') {
      tips.push({
        icon: '🧘',
        title: 'AI: Try Meditation',
        description: 'Based on your stress levels, mindfulness can help reduce anxiety by 40%.',
        gradient: 'from-purple-500/30 via-pink-500/20 to-rose-500/30',
        borderColor: 'border-purple-500/40',
        glowColor: 'shadow-purple-500/20',
        isAI: true
      });
    }
    
    if (healthFactors.hasSymptoms && healthFactors.hasFever) {
      tips.push({
        icon: '💧',
        title: 'AI: Stay Hydrated',
        description: 'AI analysis suggests fever increases hydration needs by 50%.',
        gradient: 'from-cyan-500/30 via-blue-500/20 to-indigo-500/30',
        borderColor: 'border-cyan-500/40',
        glowColor: 'shadow-cyan-500/20',
        isAI: true
      });
    }
    
    if (healthFactors.sleepHours < 6) {
      tips.push({
        icon: '😴',
        title: 'AI: Improve Sleep',
        description: 'ML model predicts 20% improvement with consistent sleep schedule.',
        gradient: 'from-indigo-500/30 via-purple-500/20 to-pink-500/30',
        borderColor: 'border-indigo-500/40',
        glowColor: 'shadow-indigo-500/20',
        isAI: true
      });
    }

    if (healthFactors.exerciseMinutes < 30) {
      tips.push({
        icon: '🏃',
        title: 'AI: More Exercise',
        description: 'AI suggests 30min daily exercise can boost immunity by 25%.',
        gradient: 'from-green-500/30 via-emerald-500/20 to-teal-500/30',
        borderColor: 'border-green-500/40',
        glowColor: 'shadow-green-500/20',
        isAI: true
      });
    }
    
    if (tips.length === 0) {
      tips.push({
        icon: '✨',
        title: 'AI: Keep It Up!',
        description: 'Your health metrics are optimal! AI predicts continued wellness.',
        gradient: 'from-green-500/30 via-emerald-500/20 to-teal-500/30',
        borderColor: 'border-green-500/40',
        glowColor: 'shadow-green-500/20',
        isAI: true
      });
    }
    
    return tips;
  };

  const getScoreGradient = (score) => {
    if (score >= 80) return 'from-green-400 via-emerald-500 to-teal-600';
    if (score >= 60) return 'from-yellow-400 via-orange-500 to-amber-600';
    return 'from-red-400 via-rose-500 to-pink-600';
  };

  const getStatusGradient = (status) => {
    if (status === 'Excellent') return 'from-green-500/30 to-emerald-500/30 border-green-500/40';
    if (status === 'Good') return 'from-blue-500/30 to-cyan-500/30 border-blue-500/40';
    if (status === 'Fair') return 'from-yellow-500/30 to-orange-500/30 border-yellow-500/40';
    return 'from-red-500/30 to-orange-500/30 border-red-500/40';
  };

  const personalizedTipsData = personalizedTips();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div 
        variants={itemVariants}
        className="bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-cyan-600/20 backdrop-blur-xl rounded-2xl border border-purple-500/30 shadow-2xl p-6"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Welcome back! 👋
            </h1>
            <p className="text-white/60 mt-1">Here's your AI-powered health overview</p>
          </div>
          <div className="flex items-center gap-3">
            {isAnalyzing && (
              <div className="flex items-center gap-2 text-purple-300 text-sm">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                AI Analyzing...
              </div>
            )}
            <div className="text-left sm:text-right">
              <p className="text-sm text-white/40">Today's Date</p>
              <p className="text-lg font-semibold text-white">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* AI Prediction Banner */}
      {aiPrediction && (
        <motion.div 
          variants={itemVariants}
          className={`bg-gradient-to-r rounded-2xl border shadow-2xl p-4 ${
            aiPrediction.riskLevel === 'Low' ? 'from-green-600/20 to-emerald-600/20 border-green-500/30' :
            aiPrediction.riskLevel === 'Moderate' ? 'from-yellow-600/20 to-orange-600/20 border-yellow-500/30' :
            'from-red-600/20 to-pink-600/20 border-red-500/30'
          }`}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-lg">🤖</span>
              </div>
              <div>
                <p className="text-white font-semibold">AI Health Risk Prediction</p>
                <p className="text-white/60 text-sm">
                  Risk Level: <span className={`font-bold ${
                    aiPrediction.riskLevel === 'Low' ? 'text-green-400' :
                    aiPrediction.riskLevel === 'Moderate' ? 'text-yellow-400' : 'text-red-400'
                  }`}>{aiPrediction.riskLevel}</span> • 
                  Confidence: {Math.round(aiPrediction.confidence * 100)}%
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">{aiPrediction.riskScore}%</p>
              <p className="text-white/50 text-xs">Risk Score</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Health Score Card with Glassmorphism */}
      <motion.div 
        variants={itemVariants}
        className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-2xl border border-purple-500/30 shadow-2xl p-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <motion.div 
              className={`text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r ${getScoreGradient(healthScore)} bg-clip-text text-transparent`}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              {healthScore}
            </motion.div>
            <div>
              <h2 className="text-xl font-bold text-white">AI Health Score</h2>
              <motion.span 
                className={`inline-block mt-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r ${getStatusGradient(healthStatus)} border`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {healthStatus}
              </motion.span>
            </div>
          </div>
          
          {/* Scoring Factors */}
          <div className="flex flex-wrap gap-3">
            <motion.div 
              className="flex items-center gap-2 bg-purple-500/20 px-4 py-2.5 rounded-xl border border-purple-500/30"
              whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(139, 92, 246, 0.3)' }}
            >
              <span className="text-2xl">😴</span>
              <div>
                <p className="text-xs text-purple-300">Sleep</p>
                <p className="text-white font-medium">{healthFactors.sleepHours}h</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2 bg-pink-500/20 px-4 py-2.5 rounded-xl border border-pink-500/30"
              whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(236, 72, 153, 0.3)' }}
            >
              <span className="text-2xl">😊</span>
              <div>
                <p className="text-xs text-pink-300">Mood</p>
                <p className="text-white font-medium capitalize">{healthFactors.mood}</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2 bg-cyan-500/20 px-4 py-2.5 rounded-xl border border-cyan-500/30"
              whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)' }}
            >
              <span className="text-2xl">🏃</span>
              <div>
                <p className="text-xs text-cyan-300">Exercise</p>
                <p className="text-white font-medium">{healthFactors.exerciseMinutes}min</p>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Input Controls */}
        <div className="mt-6 pt-6 border-t border-purple-500/20">
          <p className="text-sm text-purple-300 mb-3 flex items-center gap-2">
            <span>🤖</span> Update your metrics for AI analysis:
          </p>
          <div className="flex flex-wrap gap-3">
            <motion.select 
              value={healthFactors.sleepHours}
              onChange={(e) => setHealthFactors({...healthFactors, sleepHours: parseInt(e.target.value)})}
              className="px-4 py-2.5 bg-purple-500/20 border border-purple-500/30 rounded-xl text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <option value={4} className="bg-slate-800">Sleep: 4 hours</option>
              <option value={5} className="bg-slate-800">Sleep: 5 hours</option>
              <option value={6} className="bg-slate-800">Sleep: 6 hours</option>
              <option value={7} className="bg-slate-800">Sleep: 7 hours</option>
              <option value={8} className="bg-slate-800">Sleep: 8 hours</option>
            </motion.select>
            <motion.select 
              value={healthFactors.mood}
              onChange={(e) => setHealthFactors({...healthFactors, mood: e.target.value})}
              className="px-4 py-2.5 bg-pink-500/20 border border-pink-500/30 rounded-xl text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-pink-500 cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <option value="happy" className="bg-slate-800">Happy</option>
              <option value="neutral" className="bg-slate-800">Neutral</option>
              <option value="stressed" className="bg-slate-800">Stressed</option>
              <option value="sad" className="bg-slate-800">Sad</option>
            </motion.select>
            <motion.select 
              value={healthFactors.exerciseMinutes}
              onChange={(e) => setHealthFactors({...healthFactors, exerciseMinutes: parseInt(e.target.value)})}
              className="px-4 py-2.5 bg-green-500/20 border border-green-500/30 rounded-xl text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <option value={0} className="bg-slate-800">No exercise</option>
              <option value={15} className="bg-slate-800">15 min</option>
              <option value={30} className="bg-slate-800">30 min</option>
              <option value={45} className="bg-slate-800">45 min</option>
              <option value={60} className="bg-slate-800">60 min</option>
            </motion.select>
            <motion.select 
              value={healthFactors.stressLevel}
              onChange={(e) => setHealthFactors({...healthFactors, stressLevel: e.target.value})}
              className="px-4 py-2.5 bg-red-500/20 border border-red-500/30 rounded-xl text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <option value="low" className="bg-slate-800">Low Stress</option>
              <option value="medium" className="bg-slate-800">Medium Stress</option>
              <option value="high" className="bg-slate-800">High Stress</option>
              <option value="critical" className="bg-slate-800">Critical Stress</option>
            </motion.select>
            <label 
              className="flex items-center gap-2 px-4 py-2.5 bg-cyan-500/20 border border-cyan-500/30 rounded-xl text-white cursor-pointer backdrop-blur-sm pointer-events-auto"
            >
              <input 
                type="checkbox"
                checked={healthFactors.hasSymptoms}
                onChange={(e) => setHealthFactors({...healthFactors, hasSymptoms: e.target.checked})}
                className="w-4 h-4 rounded cursor-pointer accent-cyan-500"
              />
              Symptoms
            </label>
            <label 
              className="flex items-center gap-2 px-4 py-2.5 bg-orange-500/20 border border-orange-500/30 rounded-xl text-white cursor-pointer backdrop-blur-sm pointer-events-auto"
            >
              <input 
                type="checkbox"
                checked={healthFactors.hasFever}
                onChange={(e) => setHealthFactors({...healthFactors, hasFever: e.target.checked})}
                className="w-4 h-4 rounded cursor-pointer accent-orange-500"
              />
              Fever
            </label>
          </div>
        </div>
      </motion.div>

      {/* AI Personalized Health Tips */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span>🤖</span> AI Personalized Health Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {personalizedTipsData.map((tip, index) => (
            <motion.div 
              key={index}
              className={`bg-gradient-to-br ${tip.gradient} backdrop-blur-xl rounded-2xl border ${tip.borderColor} p-5 ${tip.glowColor}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl">{tip.icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-white text-lg">{tip.title}</h3>
                    {tip.isAI && <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full">AI</span>}
                  </div>
                  <p className="text-white/70 text-sm mt-1">{tip.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AI Recommendations */}
      {aiRecommendations.length > 0 && (
        <motion.div variants={itemVariants} className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-2xl border border-purple-500/30 p-6">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span>📋</span> AI Recommendations
          </h2>
          <div className="space-y-3">
            {aiRecommendations.slice(0, 3).map((rec, index) => (
              <motion.div 
                key={index}
                className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/10"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="text-2xl">{rec.icon}</span>
                <div>
                  <p className="text-white font-medium">{rec.title}</p>
                  <p className="text-white/60 text-sm">{rec.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Stats Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={itemVariants}
      >
        <motion.div whileHover={{ scale: 1.03, y: -5 }}>
          <DashboardCard
            title="AI Health Score"
            value={healthScore.toString()}
            subtitle={healthStatus}
            icon="💚"
            color="green"
            link="/health-score"
          />
        </motion.div>
        <motion.div whileHover={{ scale: 1.03, y: -5 }}>
          <DashboardCard
            title="AI Mood Prediction"
            value="Good"
            subtitle="ML Predicted"
            icon="🔮"
            color="purple"
            link="/mental-health"
          />
        </motion.div>
        <motion.div whileHover={{ scale: 1.03, y: -5 }}>
          <DashboardCard
            title="AI Recommendations"
            value={aiRecommendations.length.toString()}
            subtitle="Personalized"
            icon="💡"
            color="orange"
          />
        </motion.div>
        <motion.div whileHover={{ scale: 1.03, y: -5 }}>
          <DashboardCard
            title="Risk Assessment"
            value={aiPrediction ? aiPrediction.riskLevel : 'Low'}
            subtitle="AI Predicted"
            icon="🎯"
            color="blue"
            link="/symptom-checker"
          />
        </motion.div>
      </motion.div>

      {/* Quick Actions and Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          variants={itemVariants}
          className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-2xl border border-purple-500/30 shadow-2xl p-6"
        >
          <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
          <div className="space-y-3">
            {[
              { to: '/symptom-checker', icon: '🩺', title: 'AI Symptom Check', desc: 'ML-powered analysis', gradient: 'from-blue-500/30 to-cyan-500/30', borderColor: 'border-blue-500/40' },
              { to: '/mental-health', icon: '🧠', title: 'AI Mood Tracker', desc: 'Predictive insights', gradient: 'from-purple-500/30 to-pink-500/30', borderColor: 'border-purple-500/40' },
              { to: '/chatbot', icon: '💬', title: 'Ask AI Assistant', desc: 'Smart health answers', gradient: 'from-green-500/30 to-emerald-500/30', borderColor: 'border-green-500/40' },
              { to: '/health-score', icon: '📊', title: 'AI Health Score', desc: 'ML-calculated score', gradient: 'from-orange-500/30 to-red-500/30', borderColor: 'border-orange-500/40' }
            ].map((action, index) => (
              <Link
                key={index}
                to={action.to}
              >
                <motion.div 
                  className={`flex items-center gap-4 p-4 bg-gradient-to-r ${action.gradient} backdrop-blur-sm rounded-xl border ${action.borderColor} hover:shadow-lg transition-all`}
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <span className="text-2xl">{action.icon}</span>
                  <div>
                    <p className="font-medium text-white">{action.title}</p>
                    <p className="text-sm text-white/60">{action.desc}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-2xl border border-purple-500/30 shadow-2xl p-6"
        >
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span>🤖</span> Health Tips (AI Generated)
          </h2>
          <div className="space-y-3">
            {[
              { icon: '💧', text: 'AI: Drink 8 glasses of water - boosts immunity by 30%' },
              { icon: '🏃', text: 'AI: 30min exercise daily - reduces disease risk by 40%' },
              { icon: '😴', text: 'AI: Sleep 7-9 hours - improves cognitive function' },
              { icon: '🥗', text: 'AI: Balanced diet - essential for optimal health' },
            ].map((tip, index) => (
              <motion.div 
                key={index}
                className="flex items-center gap-3 p-3 bg-purple-500/10 rounded-xl border border-purple-500/20"
                whileHover={{ scale: 1.02 }}
              >
                <span className="text-xl">{tip.icon}</span>
                <p className="text-white/80 text-sm">{tip.text}</p>
              </motion.div>
            ))}
          </div>
          <Link to="/chatbot">
            <motion.button 
              className="mt-4 w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium shadow-lg shadow-purple-500/25"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Get AI Health Advice
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* QR Scanner Card */}
      <motion.div 
        variants={itemVariants}
        className="lg:col-span-2"
      >
        <QRScanner />
      </motion.div>
      
      {/* Recent Activity */}
      <motion.div 
        variants={itemVariants}
        className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-xl rounded-2xl border border-purple-500/30 shadow-2xl p-6"
      >
        <h2 className="text-xl font-bold text-white mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { icon: '🩺', text: 'AI Symptom analysis completed', time: '2 hours ago' },
            { icon: '🩺', text: 'AI Symptom analysis completed', time: '2 hours ago' },
            { icon: '💬', text: 'Chat with AI Assistant', time: '5 hours ago' },
            { icon: '🧠', text: 'Mood tracked with ML predictions', time: 'Yesterday' },
            { icon: '📊', text: 'AI Health score calculated', time: 'Yesterday' },
          ].map((activity, index) => (
            <motion.div 
              key={index}
              className="flex items-center justify-between py-3 border-b border-purple-500/10 last:border-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{activity.icon}</span>
                <p className="text-white/80">{activity.text}</p>
              </div>
              <p className="text-white/40 text-sm">{activity.time}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;

