import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const moodConfig = {
  great: { min: 8, emoji: '😄', label: 'Excellent', bg: 'from-emerald-500 to-green-500' },
  good: { min: 6, emoji: '🙂', label: 'Good', bg: 'from-blue-500 to-cyan-500' },
  okay: { min: 4, emoji: '😐', label: 'Okay', bg: 'from-amber-500 to-orange-500' },
  low: { min: 0, emoji: '😔', label: 'Low', bg: 'from-red-500 to-pink-500' }
};

const getMoodConfig = (value) => {
  if (value >= 8) return moodConfig.great;
  if (value >= 6) return moodConfig.good;
  if (value >= 4) return moodConfig.okay;
  return moodConfig.low;
};

const MoodChart = ({ moodHistory = [], wellnessScore = null }) => {
  const [hoveredBar, setHoveredBar] = useState(null);

  const data = useMemo(() => {
    return moodHistory.length > 0 ? moodHistory : [
      { day: 'Mon', mood: 7 },
      { day: 'Tue', mood: 8 },
      { day: 'Wed', mood: 6 },
      { day: 'Thu', mood: 9 },
      { day: 'Fri', mood: 7 },
      { day: 'Sat', mood: 8 },
      { day: 'Sun', mood: 9 }
    ];
  }, [moodHistory]);

  const stats = useMemo(() => {
    if (data.length === 0) return { avg: 0, highest: 0, lowest: 0 };
    const moods = data.map(d => d.mood);
    const avg = moods.reduce((a, b) => a + b, 0) / moods.length;
    return {
      avg: avg.toFixed(1),
      highest: Math.max(...moods),
      lowest: Math.min(...moods)
    };
  }, [data]);

  // Use wellnessScore if provided, otherwise use calculated average
  const displayScore = wellnessScore !== null ? wellnessScore : stats.avg;
  const displayMoodConfig = getMoodConfig(parseFloat(displayScore));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              AI Wellness Score
              <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full">ML Powered</span>
            </h3>
            <p className="text-slate-400 text-xs">Your emotional wellness journey</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-500/30">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{displayMoodConfig.emoji}</span>
              <div>
                <p className="text-purple-300 text-xs">Wellness Score</p>
                <p className="text-white font-bold text-lg">{displayScore}/10</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 space-y-3">
        <div className="flex justify-between mb-1 ml-14">
          <span className="text-xs text-slate-500">0</span>
          <span className="text-xs text-slate-500">2</span>
          <span className="text-xs text-slate-500">4</span>
          <span className="text-xs text-slate-500">6</span>
          <span className="text-xs text-slate-500">8</span>
          <span className="text-xs text-slate-500">10</span>
        </div>

        {data.map((entry, index) => {
          const mood = getMoodConfig(entry.mood);
          const widthPercent = (entry.mood / 10) * 100;
          const isHovered = hoveredBar === index;

          return (
            <div
              key={entry.day}
              className="relative group"
              onMouseEnter={() => setHoveredBar(index)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 text-right text-sm font-medium text-slate-400">
                {entry.day}
              </div>

              <div className="ml-14 h-8 bg-slate-800/50 rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="flex-1 border-r border-slate-700/30"></div>
                  ))}
                </div>

                <motion.div
                  className="absolute top-0 left-0 h-full rounded-lg overflow-hidden"
                  style={{ width: widthPercent + '%' }}
                  initial={{ width: '0%' }}
                  animate={{ width: widthPercent + '%' }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <div className={'w-full h-full bg-gradient-to-r ' + mood.bg}>
                    <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent"></div>
                  </div>
                </motion.div>

                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <span className="text-sm font-bold text-slate-300">{entry.mood}</span>
                  <span className="text-xs text-slate-500">/10</span>
                </div>
              </div>

              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-1/2 -translate-x-1/2 -top-12 px-3 py-2 bg-slate-900/95 rounded-lg border border-slate-700 z-20"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{mood.emoji}</span>
                      <p className="text-white font-bold text-sm">{entry.mood}/10 - {mood.label}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        <div className="ml-14 h-px bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-4 mt-6 pt-4 border-t border-slate-800">
        {Object.values(moodConfig).map((mood, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <div className={'w-3 h-3 rounded-full bg-gradient-to-r ' + mood.bg}></div>
            <span className="text-slate-400 text-xs">{mood.label}</span>
          </div>
        ))}
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-3 mt-4">
        <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
          <p className="text-emerald-400 text-xs">Highest</p>
          <p className="text-xl font-bold text-white">{stats.highest}/10</p>
        </div>
        <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
          <p className="text-blue-400 text-xs">Average</p>
          <p className="text-xl font-bold text-white">{stats.avg}/10</p>
        </div>
        <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20">
          <p className="text-red-400 text-xs">Lowest</p>
          <p className="text-xl font-bold text-white">{stats.lowest}/10</p>
        </div>
      </div>
    </motion.div>
  );
};

export default MoodChart;

