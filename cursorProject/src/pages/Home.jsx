import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <h1>Home Page</h1>
        <div className="nav-actions">
          <span className="user-info">Welcome, {user?.email}</span>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </nav>
      
      <div className="content">
        <div className="welcome-section">
          <h2>Welcome to the Home Page!</h2>
          <p>This is a protected page that only authenticated users can access.</p>
          
          <div className="user-details">
            <h3>Your Information:</h3>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Role:</strong> {user?.role}</p>
          </div>

          <div className="actions">
            {user?.role === 'admin' && (
              <button 
                onClick={() => navigate('/admin')} 
                className="admin-button"
              >
                Go to Admin Panel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
