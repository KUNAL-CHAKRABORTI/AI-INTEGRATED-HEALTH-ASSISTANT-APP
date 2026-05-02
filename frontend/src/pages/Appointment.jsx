import { useState } from 'react';
import { motion } from 'framer-motion';

const doctors = [
  { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', icon: '❤️' },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurologist', icon: '🧠' },
  { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Pediatrician', icon: '👶' },
  { id: 4, name: 'Dr. David Kim', specialty: 'Dermatologist', icon: '✨' },
  { id: 5, name: 'Dr. Lisa Patel', specialty: 'General Physician', icon: '🩺' }
];

const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    doctor: '',
    date: '',
    time: '',
    reason: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\+?[\d\s-()]{10,}$/.test(formData.phone)) newErrors.phone = 'Phone is invalid';
    if (!formData.doctor) newErrors.doctor = 'Please select a doctor';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (!formData.reason.trim()) newErrors.reason = 'Reason is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5001/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Appointment booking failed");
        return;
      }

      setSubmitted(true);

      // ✅ Reset form after success (IMPORTANT)
      setFormData({
        name: "",
        email: "",
        phone: "",
        doctor: "",
        date: "",
        time: "",
        reason: ""
      });

    } catch (error) {
      console.error(error); // better debugging
      alert("Server not responding");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error on change
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-indigo-900/80 to-purple-900/90 z-10"></div>
        <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=400&fit=crop" alt="Doctor" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-20 p-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">👨‍⚕️</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Book Appointment</h1>
              <p className="text-blue-200">Schedule with our expert doctors</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Doctors Grid */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doctor) => (
          <motion.div
            key={doctor.id}
            whileHover={{ scale: 1.02, y: -4 }}
            className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-6 text-center shadow-xl hover:shadow-blue-500/20 hover:border-blue-400/50 transition-all cursor-pointer group"
            onClick={() => setFormData({ ...formData, doctor: doctor.name })}
          >
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{doctor.icon}</div>
            <h3 className="font-bold text-white text-lg mb-1">{doctor.name}</h3>
            <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm font-medium border border-blue-500/30">
              {doctor.specialty}
            </span>
            {formData.doctor === doctor.name && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -inset-2 bg-blue-500/20 rounded-2xl -z-10 blur"
              />
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Customer Care */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <a
          href="tel:+919810245121"
          className="bg-gradient-to-br from-green-900/60 to-emerald-900/60 backdrop-blur-xl rounded-2xl border border-green-500/30 p-6 text-center block"
        >
          <div className="text-3xl mb-3">📞</div>
          <h3 className="text-lg font-bold text-white mb-2">Customer Care</h3>
          <p className="text-green-300 mb-3">For booking help:</p>
          <p className="text-2xl font-bold text-green-400">+91 98102 45121</p>
        </a>

        <a
          href="https://wa.me/919810245121?text=Hello%2C%20I%20want%20to%20book%20an%20appointment"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-br from-purple-900/60 to-pink-900/60 backdrop-blur-xl rounded-2xl border border-purple-500/30 p-6 text-center block"
        >
          <div className="text-3xl mb-3">💬</div>
          <h3 className="text-lg font-bold text-white mb-2">Live Chat</h3>
          <p className="text-purple-300 mb-3">24/7 Support Available</p>
          <p className="text-2xl font-bold text-purple-400">Click to Chat</p>
        </a>
      </motion.div>

      {/* Form */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2">
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-2 h-10 bg-gradient-to-b from-blue-400 to-indigo-500 rounded-full"></span>
            Appointment Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all ${errors.name ? 'border-red-500' : 'border-white/10'}`}
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all ${errors.email ? 'border-red-500' : 'border-white/10'}`}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all ${errors.phone ? 'border-red-500' : 'border-white/10'}`}
                  placeholder="+1 (555) 123-4567"
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Appointment Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all ${errors.date ? 'border-red-500' : 'border-white/10'}`}
                />
                {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Time Slot *</label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all ${errors.time ? 'border-red-500' : 'border-white/10'}`}
                >
                  <option value="" className="text-black">Select time</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot} className="text-black">
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Reason for Visit *</label>
                <textarea
                  name="reason"
                  rows="3"
                  value={formData.reason}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all resize-none ${errors.reason ? 'border-red-500' : 'border-white/10'}`}
                  placeholder="Describe your symptoms or reason for visit..."
                />
                {errors.reason && <p className="text-red-400 text-xs mt-1">{errors.reason}</p>}
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 hover:from-blue-600 hover:via-indigo-600 hover:to-purple-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Booking...
                </>
              ) : (
                '📅 Book Appointment Now'
              )}
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* Success Modal */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSubmitted(false)}
        >
          <motion.div
            initial={{ scale: 0.8, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-gradient-to-br from-green-900/95 to-emerald-900/95 backdrop-blur-xl rounded-3xl border border-green-500/30 p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl text-3xl"
              >
                ✅
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-2">Appointment Booked!</h2>
              <p className="text-green-200 mb-6">We'll send confirmation to {formData.email}</p>
            </div>
            <div className="space-y-3 mb-8 text-left text-sm">
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                <span className="text-blue-400">👨‍⚕️</span>
                <span>Doctor: <span className="font-semibold text-white">{formData.doctor}</span></span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                <span className="text-indigo-400">📅</span>
                <span>Date: <span className="font-semibold text-white">{new Date(formData.date).toLocaleDateString()}</span></span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                <span className="text-purple-400">🕒</span>
                <span>Time: <span className="font-semibold text-white">{formData.time}</span></span>
              </div>
            </div>
            <motion.button
              onClick={() => setSubmitted(false)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-2xl shadow-lg transition-all"
            >
              Book Another
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Appointment;

