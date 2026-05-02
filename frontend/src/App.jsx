import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useState, useEffect, createContext, useContext } from 'react';
import Sidebar from './components/Sidebar';
import SparkleBackground from './components/SparkleBackground';
import Dashboard from './pages/Dashboard';
import SymptomChecker from './pages/SymptomChecker';
import MentalHealth from './pages/MentalHealth';
import Chatbot from './pages/Chatbot';
import HealthScore from './pages/HealthScore';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import Pharmacy from './pages/Pharmacy';
import DietPlanner from './pages/DietPlanner';
import Appointment from './pages/Appointment';
import ThankYou from "./pages/ThankYou";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

// ScrollToTop component to handle scroll on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const PageWrapper = ({ children }) => <div>{children}</div>;

const AppLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkDesktop = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      if (desktop) {
        setSidebarOpen(true);
      }
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  const sidebarTransform = isDesktop ? 'translateX(0)' : (sidebarOpen ? 'translateX(0)' : 'translateX(-100%)');

  // Show hamburger only on mobile when sidebar is closed
  const showHamburger = !isDesktop && !sidebarOpen;

  return (
    <div className="flex min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900 -z-10" />

      {/* Static background elements - no animations to prevent jumping */}
      <div className="fixed top-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl -z-5 hidden sm:block" />
      <div className="fixed bottom-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -z-5 hidden sm:block" />

      <button onClick={toggleSidebar} className={`fixed top-4 left-4 z-50 p-2 rounded-lg bg-slate-800/90 backdrop-blur-md border border-purple-500/30 text-white hover:bg-slate-700/80 transition-all duration-300 ${showHamburger ? 'block' : 'hidden'}`} aria-label="Toggle menu">
        {sidebarOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      <div className="fixed inset-y-0 left-0 w-72 z-40" style={{ transform: sidebarTransform, transition: 'transform 300ms ease-in-out' }}>
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      </div>

      {sidebarOpen && !isDesktop && <div className="fixed inset-0 bg-black/50 z-30" onClick={closeSidebar} />}

      <main className="flex-1 p-4 sm:p-6 min-h-screen overflow-y-auto pt-16 lg:pt-6 lg:ml-72">
        {children}
      </main>
    </div>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      <Router>
        <ScrollToTop />
        <SparkleBackground />
        <Routes>
          <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
          <Route path="/signup" element={isAuthenticated ? <Navigate to="/" replace /> : <Signup />} />
          <Route path="/" element={<ProtectedRoute><AppLayout><PageWrapper><Dashboard /></PageWrapper></AppLayout></ProtectedRoute>} />
          <Route path="/symptom-checker" element={<ProtectedRoute><AppLayout><PageWrapper><SymptomChecker /></PageWrapper></AppLayout></ProtectedRoute>} />
          <Route path="/mental-health" element={<ProtectedRoute><AppLayout><PageWrapper><MentalHealth /></PageWrapper></AppLayout></ProtectedRoute>} />
          <Route path="/chatbot" element={<ProtectedRoute><AppLayout><PageWrapper><Chatbot /></PageWrapper></AppLayout></ProtectedRoute>} />
          <Route path="/health-score" element={<ProtectedRoute><AppLayout><PageWrapper><HealthScore /></PageWrapper></AppLayout></ProtectedRoute>} />
          <Route path="/about" element={<ProtectedRoute><AppLayout><PageWrapper><About /></PageWrapper></AppLayout></ProtectedRoute>} />
          <Route path="/pharmacy" element={<ProtectedRoute><AppLayout><PageWrapper><Pharmacy /></PageWrapper></AppLayout></ProtectedRoute>} />
          <Route path="/diet-planner" element={<ProtectedRoute><AppLayout><PageWrapper><DietPlanner /></PageWrapper></AppLayout></ProtectedRoute>} />
          <Route path="/appointment" element={<ProtectedRoute><AppLayout><PageWrapper><Appointment /></PageWrapper></AppLayout></ProtectedRoute>} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/about" element={<ProtectedRoute><AppLayout><PageWrapper><About /></PageWrapper></AppLayout></ProtectedRoute>} />
          <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;


