import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Splash from './pages/Splash';
import Login from './components/auth/Login';
import Home from './pages/Home';
import BusList from './pages/BusList';
import SeatSelection from './pages/SeatSelection';
import Confirmation from './pages/Confirmation';
import OperatorDashboard from './pages/OperatorDashboard';
import LiveTracker from './pages/LiveTracker';
import UserProfile from './pages/UserProfile';
import Offers from './pages/Offers';
import Reviews from './pages/Reviews';
import DiagnosticTest from './pages/DiagnosticTest';
import AIChatbot from './components/AIChatbot';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      if (location.pathname === '/') {
        navigate('/home', { replace: true });
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [navigate, location.pathname]);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setShowLoginModal(false);
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  };

  if (loading && location.pathname === '/') {
    return <Splash />;
  }

  return (
    <LanguageProvider>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/test" element={<DiagnosticTest />} />
        <Route path="/home" element={<Home user={user} setUser={setUser} setShowLoginModal={setShowLoginModal} />} />
        <Route path="/bus-list" element={<BusList user={user} setShowLoginModal={setShowLoginModal} setPendingAction={setPendingAction} />} />
        <Route path="/seat-selection" element={user ? <SeatSelection /> : <Navigate to="/home" />} />
        <Route path="/confirmation" element={user ? <Confirmation user={user} /> : <Navigate to="/home" />} />
        <Route path="/live-tracker" element={user ? <LiveTracker user={user} /> : <Navigate to="/home" />} />
        <Route path="/profile" element={user ? <UserProfile user={user} setUser={setUser} /> : <Navigate to="/home" />} />
        <Route path="/offers" element={<Offers user={user} />} />
        <Route path="/reviews" element={<Reviews user={user} />} />
        <Route path="/operator-login" element={<Login setUser={setUser} isOperatorOnly={true} />} />
        <Route path="/operator-dashboard" element={user?.role === 'operator' ? <OperatorDashboard setUser={setUser} /> : <Navigate to="/operator-login" />} />
      </Routes>

      {showLoginModal && (
        <div className="overlay-backdrop" onClick={(e) => e.target === e.currentTarget && setShowLoginModal(false)}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '440px', animation: 'scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
            <button 
              onClick={() => setShowLoginModal(false)}
              style={{
                position: 'absolute',
                top: '-16px',
                right: '-16px',
                background: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                cursor: 'pointer',
                zIndex: 10001,
                fontSize: '24px',
                color: '#1e293b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
              }}
            >
              &times;
            </button>
            <Login setUser={handleLoginSuccess} isModal={true} />
          </div>
        </div>
      )}

      {/* AI Chatbot - visible on all pages */}
      <AIChatbot user={user} />
    </LanguageProvider>
  );
}
