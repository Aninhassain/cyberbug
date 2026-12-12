import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const HealthIndicator = () => {
  const [status, setStatus] = useState('checking');
  const [lastCheck, setLastCheck] = useState(null);

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const checkHealth = async () => {
    try {
      await apiService.health();
      setStatus('healthy');
    } catch (error) {
      setStatus('unhealthy');
    }
    setLastCheck(new Date().toLocaleTimeString());
  };

  const getStatusColor = () => {
    switch (status) {
      case 'healthy': return '#10b981';
      case 'unhealthy': return '#ef4444';
      default: return '#f59e0b';
    }
  };

  return (
    <div className="health-indicator">
      <div className="health-status">
        <span 
          className="status-dot" 
          style={{ backgroundColor: getStatusColor() }}
        ></span>
        <span className="status-text">API: {status.toUpperCase()}</span>
      </div>
      {lastCheck && <span className="last-check">Last check: {lastCheck}</span>}
    </div>
  );
};

export default HealthIndicator;
