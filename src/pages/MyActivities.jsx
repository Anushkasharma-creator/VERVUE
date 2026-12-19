
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import vervueMark from '../assets/vervue-mark.png';
import './MyActivities.css';

const API_URL = 'https://vervue.onrender.com';

function MyActivities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchActivities = async () => {
      const token = localStorage.getItem('vervueToken');

      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await fetch(`${API_URL}/dashboard-summary`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (response.status === 401) {
          localStorage.removeItem('vervueToken');
          localStorage.removeItem('vervueUser');
          navigate('/login');
          return;
        }

        if (!response.ok) {
          throw new Error(data.error || 'Unable to load activities.');
        }

        setActivities(data.activities || []);

      } catch (err) {
        setError(
          err.message === 'Failed to fetch'
            ? 'Unable to connect to the backend.'
            : err.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [navigate]);

  const getActivityIcon = (type) => {
    if (type === 'Resume Analysis') return '📄';
    if (type === 'Skill Assessment') return '🎯';
    if (type === 'AI Mock Interview') return '🎤';
    return '📌';
  };

  const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="activities-page">

      <header className="activities-header">
        <Link to="/dashboard" className="activities-brand">
          <img src={vervueMark} alt="VERVUE" />
          <span>VERVUE</span>
        </Link>

        <Link to="/dashboard" className="activities-back">
          ← Back to Dashboard
        </Link>
      </header>

      <main className="activities-main">

        <div className="activities-heading">
          <span>YOUR CAREER WORKSPACE</span>
          <h1>My Activities</h1>
          <p>
            Track your resume analyses, skill assessments and interview
            practice sessions.
          </p>
        </div>

        <div className="activities-summary">
          <div>
            <strong>{activities.length}</strong>
            <span>Recent Activities</span>
          </div>
          <div>
            <strong>3</strong>
            <span>Career Tools Tracked</span>
          </div>
        </div>

        <section className="activities-list-section">
          <h2>Recent Activity</h2>

          {loading && (
            <p className="activities-message">
              Loading your activities...
            </p>
          )}

          {error && (
            <p className="activities-error">{error}</p>
          )}

          {!loading && !error && activities.length === 0 && (
            <div className="activities-empty">
              <span>✦</span>
              <h3>No activities yet</h3>
              <p>
                Start using your career tools. Your completed activities
                will appear here.
              </p>
              <Link to="/dashboard">Explore Career Tools →</Link>
            </div>
          )}

          {!loading && !error && activities.length > 0 && (
            <div className="activities-list">
              {activities.map((activity, index) => (
                <article
                  className="activity-card"
                  key={`${activity.type}-${activity.created_at}-${index}`}
                >
                  <div className="activity-icon">
                    {getActivityIcon(activity.type)}
                  </div>

                  <div className="activity-details">
                    <h3>{activity.type}</h3>
                    <p>{activity.title || 'Completed activity'}</p>
                    <small>{formatDate(activity.created_at)}</small>
                  </div>

                  <div className="activity-score">
                    <strong>
                      {activity.score !== null && activity.score !== undefined
                        ? `${Math.round(Number(activity.score))}%`
                        : '—'}
                    </strong>
                    <span>Score</span>
                  </div>
                </article>
              ))}
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default MyActivities;
