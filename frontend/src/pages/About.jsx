import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from "react-router-dom";
const About = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [feedbackType, setFeedbackType] = useState('general');
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      ...formData,
      feedbackType,
      rating,
    };

    await fetch("https://formspree.io/f/mlgzdeeb", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });

    navigate("/thank-you");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const stats = [
    { icon: '👥', value: '1,200+', label: 'Users Helped' },
    { icon: '💬', value: '5,000+', label: 'Questions Answered' },
    { icon: '⭐', value: '4.8', label: 'User Satisfaction' }
  ];

  const benefits = [
    { icon: '⚡', title: 'Instant Health Guidance', desc: 'Get answers in seconds, not hours' },
    { icon: '🔍', title: 'Quick Symptom Check', desc: 'Check your symptoms instantly' },
    { icon: '💬', title: 'Ask Anytime', desc: '24/7 AI health assistant available' },
    { icon: '🎯', title: 'Personalized Suggestions', desc: 'Tailored health recommendations' }
  ];

  const steps = [
    { number: '1', title: 'Enter Your Symptom', desc: `Type or speak what you're experiencing` },
    { number: '2', title: 'AI Analyzes', desc: `Our AI processes your input instantly` },
    { number: '3', title: 'Get Guidance', desc: `Receive helpful health information` }
  ];

  const useCases = [
    '\"I have a headache, what should I do?\"',
    '\"What are symptoms of flu?\"',
    '\"Give me tips for better sleep.\"',
    '\"How much water should I drink?\"'
  ];

  const testimonials = [
    { text: 'Very helpful for quick health advice.', author: 'Sarah M.' },
    { text: 'Easy to use and fast responses.', author: 'John D.' },
    { text: 'Great for checking symptoms anytime.', author: 'Emily R.' }
  ];

  const futureFeatures = [
    'Health Report Analyzer 📊',
    'Medication Reminders 💊',
    'Symptom Tracker 📱',
    'Fitness AI Coach 🏃‍♂️'
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/90 via-purple-900/80 to-cyan-900/90 z-10"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=400&fit=crop')] bg-cover bg-center opacity-50"></div>
        <div className="relative z-20 p-8 text-center">
          <div className="text-6xl mb-4">🏥</div>
          <h1 className="text-4xl font-bold text-white mb-4">About AI Health Assistant</h1>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            Your personal AI-powered health companion. Check symptoms, get health tips, and ask medical questions instantly.
          </p>
        </div>
      </motion.div>

      {/* What This Website Does */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">🩺 What This Website Does</h2>
        <p className="text-gray-300 text-lg text-center max-w-3xl mx-auto">
          This AI Health Assistant helps you check symptoms, get health tips, and ask medical questions instantly using artificial intelligence.
          It's like having a knowledgeable health friend available 24/7 to answer your health concerns.
        </p>
      </motion.div>

      {/* Platform Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="bg-gradient-to-br from-violet-900/60 to-indigo-900/60 backdrop-blur-xl rounded-2xl border border-white/10 p-6 text-center"
          >
            <div className="text-4xl mb-2">{stat.icon}</div>
            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-purple-300">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* How It Helps You */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">✨ How It Helps You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-white/5 rounded-xl p-5 border border-white/10 text-center hover:bg-white/10 transition-all"
            >
              <div className="text-4xl mb-3">{benefit.icon}</div>
              <h3 className="text-white font-semibold mb-2">{benefit.title}</h3>
              <p className="text-gray-400 text-sm">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* How It Works */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-cyan-900/40 to-purple-900/40 backdrop-blur-xl rounded-2xl border border-white/10 p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">🔄 How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-gray-400">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Real Use Cases */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">💡 Real Use Cases</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="bg-gradient-to-r from-violet-500/20 to-purple-500/20 border border-violet-500/30 rounded-xl p-4 text-center"
            >
              <p className="text-purple-200 text-lg">{useCase}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Testimonials */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-br from-violet-900/40 to-pink-900/40 backdrop-blur-xl rounded-2xl border border-white/10 p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">💬 User Feedback</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="bg-white/10 rounded-xl p-5 border border-white/10"
            >
              <div className="text-yellow-400 text-xl mb-2">⭐⭐⭐⭐⭐</div>
              <p className="text-white mb-2">"{testimonial.text}"</p>
              <p className="text-purple-300 text-sm">- {testimonial.author}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Contact & Feedback Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">📝 Contact & Feedback</h2>
        <p className="text-gray-300 text-center mb-8">We'd love to hear from you! Share your feedback or get in touch with us.</p>

        {/* Rating Section */}
        <div className="mb-6">
          <label className="text-white font-medium mb-2 block text-center">How would you rate your experience?</label>
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="text-4xl transition-transform hover:scale-110"
              >
                {star <= rating ? '⭐' : '☆'}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback Type */}
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4">
          <input
            type="hidden"
            name="_next"
            value="http://localhost:5173/thank-you"
          />
          <div>
            <label className="text-white font-medium mb-2 block">Type of Feedback</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {['General', 'Bug Report', 'Feature Request', 'Other'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFeedbackType(type.toLowerCase().replace(' ', '-'))}
                  className={`p-3 rounded-xl border transition-all ${feedbackType === type.toLowerCase().replace(' ', '-')
                    ? 'bg-purple-500/30 border-purple-500 text-white'
                    : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                    }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-white font-medium mb-2 block">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label className="text-white font-medium mb-2 block">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="text-white font-medium mb-2 block">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="What's this about?"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-white font-medium mb-2 block">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Tell us what's on your mind..."
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 resize-none"
            ></textarea>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white font-bold rounded-xl shadow-lg"
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>

      {/* Privacy & Safety */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-green-900/40 to-emerald-900/40 backdrop-blur-xl rounded-2xl border border-green-500/30 p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-4 text-center">🔒 Privacy & Safety</h2>
        <div className="flex items-center justify-center gap-4 text-green-300 text-lg">
          <span className="text-4xl">🔐</span>
          <p>Your conversations are private and not shared with anyone. We value your trust and privacy.</p>
        </div>
      </motion.div>

      {/* Accuracy Disclaimer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="bg-gradient-to-r from-amber-900/40 to-orange-900/40 backdrop-blur-xl rounded-2xl border border-amber-500/30 p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-4 text-center">⚠️ Accuracy Disclaimer</h2>
        <p className="text-amber-200 text-lg text-center">
          This AI assistant provides general health information and is <strong>NOT a replacement for a professional doctor</strong>.
          Always consult a healthcare professional for medical advice, diagnosis, or treatment.
        </p>
      </motion.div>

      {/* Future Improvements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">🚀 Coming Soon</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {futureFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0 + index * 0.1 }}
              className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-4 text-center"
            >
              <p className="text-purple-200 font-medium">{feature}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Who Built It */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="bg-gradient-to-br from-indigo-900/60 to-purple-900/60 backdrop-blur-xl rounded-2xl border border-white/10 p-8 text-center"
      >
        <h2 className="text-xl font-bold text-white mb-4">👨‍💻 Who Built This</h2>
        <p className="text-gray-300 text-lg">
          Built with ❤️ by <strong>Kunal Chakraborty</strong>, a Computer Science student passionate about AI-powered health tools.
        </p>
        <p className="text-purple-300 mt-2">Dedicated to making healthcare more accessible for everyone.</p>
      </motion.div>
    </div>
  );
};

export default About;
