import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import VotingPanel from './VotingPanel';
import UserManager from './UserManager';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const username = user?.email?.split('@')[0] || 'voter';
  const initial = user?.email?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="dashboard-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark">DV</div>
          <div>
            <p className="eyebrow">Election Portal</p>
            <h1>Digital Voting Console</h1>
          </div>
        </div>

        <div className="account-panel">
          <div className="avatar">{initial}</div>
          <div className="account-copy">
            <strong>{username}</strong>
            <span>{user?.email}</span>
          </div>
          <span className={`badge ${user?.role.toLowerCase()}`}>{user?.role}</span>
          <button onClick={() => { logout(); navigate('/login'); }} className="btn-secondary">Sign Out</button>
        </div>
      </header>

      <main className="dashboard-content">
        <section className="welcome-band">
          <div>
            <p className="eyebrow">Live election workspace</p>
            <h2>Welcome, {username}</h2>
            <p>Review candidates, submit your ballot, and track the current count in one focused workspace.</p>
          </div>
          <div className="status-card">
            <span>Session</span>
            <strong>Active</strong>
          </div>
        </section>

        <VotingPanel />
        {user?.role === 'ADMIN' && <UserManager />}
      </main>
    </div>
  );
};

export default Dashboard;
