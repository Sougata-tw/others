import { useNavigate } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/home');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        
        <div className="actions">
          <button onClick={handleGoBack} className="back-button">
            ← Go Back
          </button>
          <button onClick={handleGoHome} className="home-button">
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
