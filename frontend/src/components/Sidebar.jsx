
import { NavLink } from 'react-router-dom';
import { useAuth } from '../App';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { logout } = useAuth();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { path: '/symptom-checker', label: 'Symptom Checker', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
    { path: '/mental-health', label: 'Mental Health', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
    { path: '/chatbot', label: 'AI Chatbot', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
    { path: '/health-score', label: 'Health Score', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { path: '/diet-planner', label: 'Diet Planner', icon: 'M7 20l4-16m2 16l4-16M6 9h14M4 15h14' },
    { path: '/appointment', label: 'Book Appointment', icon: 'M12 20l-6 3V4m0 0l6 3m-6-3h12M6 7h12m-6 11h6' },
    { path: '/pharmacy', label: 'Pharmacy 💊', icon: 'M9.817 18l6-6M9.817 18A2.982 2.982 0 0112 16c.265 0 .52.105.707.293l4 4a2.982 2.982 0 010 4.227 2.982 2.982 0 01-4.227 0l-4-4a2.982 2.982 0 01-.293-.707z' },
    { path: '/about', label: 'About', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  ];

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  const handleNavClick = () => {
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  return (
    <aside className="h-full w-full bg-gradient-to-b from-slate-900/90 via-purple-900/80 to-slate-900/90 backdrop-blur-2xl border-r border-purple-500/30 shadow-2xl flex flex-col relative">
      {/* Mobile Close Button - Right side */}
      <button
        onClick={() => setIsOpen(false)}
        className="absolute top-4 right-4 lg:hidden p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors z-50"
        aria-label="Close menu"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Logo Section */}
      <div className="p-6 border-b border-purple-500/20 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">HealthHub</h1>
            <p className="text-xs text-purple-300">AI Assistant</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2 scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-transparent">
  {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-4 rounded-2xl transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-500/30 via-pink-500/20 to-cyan-500/30 text-white border border-purple-500/40 shadow-lg shadow-purple-500/20'
                    : 'text-white/70 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-purple-500/10'
                }`
              }
            >
              {/* Icon (uses currentColor so it matches link text color) */}
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>

              {/* Label - inherits color from parent link */}
              <span className="text-sm font-medium truncate">{item.label}</span>
            </NavLink>
  ))}
</div>

      {/* Footer Section */}
      <div className="p-4 flex-shrink-0 space-y-3 mt-auto">
        <div className="bg-gradient-to-br from-red-500/20 via-orange-500/20 to-yellow-500/20 backdrop-blur-sm rounded-2xl p-4 border border-red-500/30">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xl">🚨</span>
            <p className="text-sm font-bold text-red-400">Emergency?</p>
          </div>
          <p className="text-xs text-red-400/80">Call 911 for medical emergencies</p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-4 bg-gradient-to-r from-red-500/20 via-pink-500/20 to-purple-500/20 hover:from-red-500/30 hover:via-pink-500/30 hover:to-purple-500/30 backdrop-blur-sm rounded-2xl border border-red-500/30 text-white/80 hover:text-white transition-all duration-300"
        >
          <div className="p-2 bg-red-500/20 rounded-xl">
            <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </div>
          <span className="text-sm font-semibold">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

