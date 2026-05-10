import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import './Admin.css';

function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get the current admin sub-route
  const currentPath = location.pathname;
  const adminSubRoute = currentPath.replace('/admin', '') || '/';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleGoHome = () => {
    navigate('/home');
  };

  const renderAdminContent = () => {
    switch (adminSubRoute) {
      case '/':
        return (
          <div className="admin-section">
            <h2>Admin Dashboard</h2>
            <p>Welcome to the admin panel! This page is only accessible to users with admin privileges.</p>
            
            <div className="admin-features">
              <div className="feature-card">
                <h3>User Management</h3>
                <p>Manage user accounts, roles, and permissions.</p>
                <button 
                  className="feature-button"
                  onClick={() => navigate('/admin/users')}
                >
                  Manage Users
                </button>
              </div>
              
              <div className="feature-card">
                <h3>System Settings</h3>
                <p>Configure system-wide settings and preferences.</p>
                <button 
                  className="feature-button"
                  onClick={() => navigate('/admin/settings')}
                >
                  System Settings
                </button>
              </div>
              
              <div className="feature-card">
                <h3>Analytics</h3>
                <p>View detailed analytics and reports.</p>
                <button 
                  className="feature-button"
                  onClick={() => navigate('/admin/analytics')}
                >
                  View Analytics
                </button>
              </div>
              
              <div className="feature-card">
                <h3>Security</h3>
                <p>Monitor security logs and manage access controls.</p>
                <button 
                  className="feature-button"
                  onClick={() => navigate('/admin/security')}
                >
                  Security Center
                </button>
              </div>
            </div>

            <div className="admin-info">
              <h3>Admin Information:</h3>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Role:</strong> {user?.role}</p>
              <p><strong>Access Level:</strong> Full Administrative Access</p>
            </div>
          </div>
        );
      
      case '/users':
        return (
          <div className="admin-section">
            <h2>User Management</h2>
            <p>Manage user accounts, roles, and permissions.</p>
            <div className="admin-content">
              <h3>User List</h3>
              <p>Here you would see a list of all users in the system.</p>
              <button 
                className="back-button"
                onClick={() => navigate('/admin')}
              >
                ← Back to Dashboard
              </button>
            </div>
          </div>
        );
      
      case '/settings':
        return (
          <div className="admin-section">
            <h2>System Settings</h2>
            <p>Configure system-wide settings and preferences.</p>
            <div className="admin-content">
              <h3>Configuration Options</h3>
              <p>Here you would see various system configuration options.</p>
              <button 
                className="back-button"
                onClick={() => navigate('/admin')}
              >
                ← Back to Dashboard
              </button>
            </div>
          </div>
        );
      
      case '/analytics':
        return (
          <div className="admin-section">
            <h2>Analytics Dashboard</h2>
            <p>View detailed analytics and reports.</p>
            <div className="admin-content">
              <h3>System Analytics</h3>
              <p>Here you would see charts, graphs, and detailed analytics.</p>
              <button 
                className="back-button"
                onClick={() => navigate('/admin')}
              >
                ← Back to Dashboard
              </button>
            </div>
          </div>
        );
      
      case '/security':
        return (
          <div className="admin-section">
            <h2>Security Center</h2>
            <p>Monitor security logs and manage access controls.</p>
            <div className="admin-content">
              <h3>Security Monitoring</h3>
              <p>Here you would see security logs, access controls, and monitoring tools.</p>
              <button 
                className="back-button"
                onClick={() => navigate('/admin')}
              >
                ← Back to Dashboard
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="admin-container">
      <nav className="navbar">
        <h1>Admin Panel</h1>
        <div className="nav-actions">
          <span className="user-info">Admin: {user?.email}</span>
          <button onClick={handleGoHome} className="home-button">
            Home
          </button>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </nav>
      
      <div className="content">
        {renderAdminContent()}
      </div>
    </div>
  );
}

export default Admin;
