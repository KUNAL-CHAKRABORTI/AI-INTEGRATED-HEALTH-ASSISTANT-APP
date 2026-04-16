import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const DashboardCards = () => {
  const [stats, setStats] = useState({
    healthScore: 0,
    moodLevel: 0,
    stepsToday: 0,
    sleepHours: 0
  });

  useEffect(() => {
    // Simulated data - in real app, fetch from backend
    const interval = setInterval(() => {
      setStats({
        healthScore: Math.floor(Math.random() * 20) + 70,
        moodLevel: Math.floor(Math.random() * 3) + 7,
        stepsToday: Math.floor(Math.random() * 3000) + 5000,
        sleepHours: Math.floor(Math.random() * 3) + 6
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const cards = [
    {
      title: 'Health Score',
      value: stats.healthScore,
      icon: '💚',
      color: 'from-green-400 via-emerald-500 to-teal-600',
      glowColor: 'shadow-green-500/30',
      borderColor: 'border-green-400/30'
    },
    {
      title: 'Mood Level',
      value: stats.moodLevel,
      icon: '🌟',
      color: 'from-purple-400 via-pink-500 to-rose-500',
      glowColor: 'shadow-purple-500/30',
      borderColor: 'border-purple-400/30'
    },
    {
      title: 'Steps Today',
      value: stats.stepsToday.toLocaleString(),
      icon: '🔥',
      color: 'from-orange-400 via-red-500 to-pink-600',
      glowColor: 'shadow-orange-500/30',
      borderColor: 'border-orange-400/30'
    },
    {
      title: 'Sleep Hours',
      value: stats.sleepHours,
      icon: '🌙',
      color: 'from-cyan-400 via-blue-500 to-indigo-600',
      glowColor: 'shadow-cyan-500/30',
      borderColor: 'border-cyan-400/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.05, y: -5 }}
          className={`bg-gradient-to-br ${card.color} rounded-2xl shadow-2xl p-6 text-white relative overflow-hidden`}
          style={{ boxShadow: `0 10px 40px rgba(0, 0, 0, 0.3), 0 0 30px var(--glow-color)` }}
        >
          {/* Animated shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.5 }}
          />
          
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-white/90 text-sm font-semibold">{card.title}</p>
              <motion.p 
                className="text-4xl font-bold mt-2"
                key={card.value}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500 }}
              >
                {card.value}{card.suffix || ''}
              </motion.p>
            </div>
            <motion.div 
              className="text-5xl"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {card.icon}
            </motion.div>
          </div>
          
          {/* Progress bar */}
          <div className="mt-4 bg-white/20 rounded-full h-2.5 overflow-hidden">
            <motion.div
              className="bg-white rounded-full h-2.5"
              initial={{ width: 0 }}
              animate={{ width: `${typeof card.value === 'number' && !isNaN(card.value) ? Math.min(card.value, 100) : 50}%` }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default DashboardCards;

