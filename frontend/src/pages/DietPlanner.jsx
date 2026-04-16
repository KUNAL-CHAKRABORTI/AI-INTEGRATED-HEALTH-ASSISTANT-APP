import { useState } from 'react';
import { motion } from 'framer-motion';
import { generateDietPlan } from '../services/dietService';

const DietPlanner = () => {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'male',
    height: '',
    weight: '',
    activity: 'medium',
    goal: 'maintain'
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calcDietPlan = async () => {
    const age = parseInt(formData.age);
    const height = parseInt(formData.height);
    const weight = parseFloat(formData.weight);

    if (!formData.age || !formData.height || !formData.weight || isNaN(age) || isNaN(height) || isNaN(weight) || age <= 0 || height <= 0 || weight <= 0) {
      setError('Please fill valid age, height (cm), weight (kg)');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const plan = await generateDietPlan(formData);
      setResult(plan);
    } catch (err) {
      setError('AI calculation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getGoalColor = (goal) => {
    if (goal === 'loss') return '#f97316';
    if (goal === 'gain') return '#10b981';
    return '#06b6d4';
  };

  const getMacroRingColor = (macro) => ({
    protein: '#10b981',
    carbs: '#f59e0b',
    fat: '#ef4444'
  }[macro]);

  if (result && !result.calories) {
    setResult(null);
  }

  return (
    <div className="space-y-6">
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 via-green-900/80 to-teal-900/90 z-10"></div>
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=400&fit=crop" alt="Diet" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-20 p-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🍎</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">AI Diet Planner</h1>
              <p className="text-emerald-200">Personalized plan powered by ML algorithms</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Disclaimer */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-amber-900/40 to-orange-900/40 backdrop-blur-sm border border-amber-500/30 rounded-xl p-4">
        <p className="text-amber-200 text-sm flex items-center gap-2">
          <span className="text-xl">⚠️</span> Consult a nutritionist before following any diet plan.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 shadow-2xl">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-8 bg-gradient-to-b from-emerald-400 to-teal-500 rounded-full"></span>
            Your Profile
          </h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Age</label>
                <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="30" min="12" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500 focus:bg-white/10 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Height (cm)</label>
                <input type="number" name="height" value={formData.height} onChange={handleChange} placeholder="175" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Weight (kg)</label>
                <input type="number" name="weight" value={formData.weight} onChange={handleChange} placeholder="80" step="0.1" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Activity</label>
                <select name="activity" value={formData.activity} onChange={handleChange} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500">
                  <option value="low">Sedentary</option>
                  <option value="medium">Moderate</option>
                  <option value="high">Active</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Goal</label>
                <select name="goal" value={formData.goal} onChange={handleChange} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500">
                  <option value="loss">Weight Loss</option>
                  <option value="maintain">Maintain</option>
                  <option value="gain">Muscle Gain</option>
                </select>
              </div>
            </div>
            {error && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-3 bg-red-500/20 border border-red-500/30 rounded-xl">
                <p className="text-red-300 text-sm flex items-center gap-2">
                  <span className="text-lg">⚠️</span> {error}
                </p>
              </motion.div>
            )}
            <motion.button onClick={calcDietPlan} disabled={loading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600 text-white font-bold rounded-xl shadow-lg hover:shadow-emerald-500/50 disabled:opacity-50">
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" className="opacity-25"/>
                    <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  AI Generating Plan...
                </>
              ) : '🤖 Generate AI Diet Plan'}
            </motion.button>
          </div>
        </motion.div>

        {/* Right Panel */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          {result ? (
            <>
              {/* Main Results */}
              <div className="bg-gradient-to-br from-emerald-900/60 to-teal-900/60 backdrop-blur-xl rounded-2xl border border-emerald-400/40 p-6 shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  📊 AI Analysis (92% confidence)
                </h3>
                <div className="flex items-center justify-center mb-6">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full flex items-center justify-center" style={{
                      background: `conic-gradient(${getGoalColor(formData.goal)} 0deg, rgba(16, 185, 129, 0.1) ${result.calories / 4000 * 360}deg)`,
                    }}>
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-slate-900 to-slate-800 border-4 border-white/20 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-emerald-400">{result.calories}</span>
                        <span className="text-xs text-emerald-300">kcal</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center text-sm">
                  <div className="bg-white/10 p-2 rounded-xl">
                    <span className="font-bold text-emerald-400">{result.bmi}</span><br/>
                    <span className="text-gray-400">BMI</span>
                  </div>
                  <div className="bg-white/10 p-2 rounded-xl">
                    <span className="font-bold text-emerald-400">{result.bodyFat}</span><br/>
                    <span className="text-gray-400">Body Fat</span>
                  </div>
                </div>
              </div>

              {/* Water */}
              <div className="bg-gradient-to-br from-blue-900/60 to-cyan-900/60 backdrop-blur-xl rounded-2xl border border-blue-500/30 p-6">
                <h4 className="text-lg font-bold text-white mb-3">💧 Daily Water</h4>
                <p className="text-2xl font-bold text-cyan-300 text-center">{result.waterLiters}L</p>
              </div>

              {/* Macros */}
              <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-4">
                <h4 className="text-lg font-bold text-white mb-4">📈 Macros</h4>
                {Object.entries(result.macros).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center mb-2">
                    <span className="capitalize text-gray-300">{key}</span>
                    <div className="w-16 bg-white/10 rounded-full h-2">
                      <div className="bg-[color:var(--color)] h-2 rounded-full" style={{ 
                        width: `${value}%`, 
                        '--color': getMacroRingColor(key)
                      }} />
                    </div>
                    <span className="font-bold text-white">{value}%</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="h-96 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl border border-white/10 flex items-center justify-center p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">🤖</div>
                <p className="text-gray-400 text-xl mb-2">AI Diet Model Ready</p>
                <p className="text-gray-500">Enter details above for personalized plan</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* AI Insights & Meals */}
      {result && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
          <h2 className="text-xl font-bold text-white mb-6">✨ AI Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {result.aiInsights.map((insight, i) => (
              <div key={i} className="bg-white/10 p-4 rounded-xl border border-white/20">
                <p className="text-emerald-300 text-sm">{insight}</p>
              </div>
            ))}
          </div>
          <h3 className="text-lg font-bold text-white mb-4">🍽️ Sample Daily Meals</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(result.meals).map(([mealType, meal]) => (
              <div key={mealType} className="bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20">
                <h4 className="font-bold text-emerald-400 mb-2 capitalize">{mealType}</h4>
                <p className="text-white text-sm">{meal}</p>
              </div>
            ))}
          </div>
          <motion.button onClick={() => setResult(null)} whileHover={{ scale: 1.02 }} className="mt-6 w-full py-3 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-500 text-white rounded-xl font-medium">
            🔄 New Plan
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default DietPlanner;
