
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import vervueMark from '../assets/vervue-mark.png';
import './MyProgress.css';

const API_URL = 'https://vervue.onrender.com';

function MyProgress() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProgress = async () => {
      const token = localStorage.getItem('vervueToken');

      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await fetch(`${API_URL}/progress-summary`, {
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
          throw new Error(data.error || 'Unable to load progress.');
        }

        setProgress(data);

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

    fetchProgress();
  }, [navigate]);

  const modules = [
    {
      key: 'resume',
      title: 'Resume Analyzer',
      icon: '📄',
      color: 'resume-progress'
    },
    {
      key: 'assessment',
      title: 'Skill Assessment',
      icon: '🎯',
      color: 'assessment-progress'
    },
    {
      key: 'interview',
      title: 'AI Mock Interview',
      icon: '🎤',
      color: 'interview-progress'
    }
  ];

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

  const getModuleClass = (module) => {
    if (module === 'Resume Analysis') return 'resume-tag';
    if (module === 'Skill Assessment') return 'assessment-tag';
    return 'interview-tag';
  };

  const history = progress?.history || [];

  const overallAverage = progress
    ? Math.round(
        modules.reduce(
          (sum, item) => sum + (progress.modules[item.key]?.average || 0),
          0
        ) / modules.length
      )
    : 0;

  return (
    <div className="progress-page">

      <header className="progress-header">
        <Link to="/dashboard" className="progress-brand">
          <img src={vervueMark} alt="VERVUE" />
          <span>VERVUE</span>
        </Link>

        <Link to="/dashboard" className="progress-back">
          ← Back to Dashboard
        </Link>
      </header>

      <main className="progress-main">

        <section className="progress-heading">
          <span>YOUR CAREER WORKSPACE</span>
          <h1>My Progress</h1>
          <p>
            Understand your performance and track your growth across
            your career preparation journey.
          </p>
        </section>

        {loading && (
          <p className="progress-message">Loading your progress...</p>
        )}

        {error && (
          <p className="progress-error">{error}</p>
        )}

        {!loading && !error && progress && (
          <>
            <section className="progress-overview">
              <div>
                <span>✦</span>
                <p>Average Performance Across Modules</p>
                <h2>{overallAverage}%</h2>
                <small>Based on your three module averages</small>
              </div>
            </section>

            <section className="module-progress-section">
              <div className="progress-section-heading">
                <h2>Module-wise Performance</h2>
                <p>Review your results from each career tool.</p>
              </div>

              <div className="module-progress-grid">
                {modules.map((item) => {
                  const data = progress.modules[item.key] || {};
                  const average = Number(data.average || 0);

                  return (
                    <article className="module-progress-card" key={item.key}>
                      <div className="module-progress-top">
                        <span>{item.icon}</span>
                        <span>{data.total || 0} attempts</span>
                      </div>

                      <h3>{item.title}</h3>

                      <div className="module-average">
                        <strong>{average}%</strong>
                        <span>Average score</span>
                      </div>

                      <div className="progress-track">
                        <div
                          className={`progress-fill ${item.color}`}
                          style={{ width: `${Math.min(100, Math.max(0, average))}%` }}
                        />
                      </div>

                      <div className="module-progress-footer">
                        <span>Best score</span>
                        <strong>{data.best_score || 0}%</strong>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="performance-history-section">
              <div className="progress-section-heading">
                <h2>Performance History</h2>
                <p>Your latest saved results across all modules.</p>
              </div>

              {history.length === 0 ? (
                <div className="progress-empty">
                  <h3>No performance records yet</h3>
                  <p>Complete a career activity to see your progress here.</p>
                </div>
              ) : (
                <div className="performance-history-list">
                  {history.map((item, index) => (
                    <article
                      className="performance-history-card"
                      key={`${item.module}-${item.created_at}-${index}`}
                    >
                      <div className="performance-history-details">
                        <span className={getModuleClass(item.module)}>
                          {item.module}
                        </span>
                        <h3>{item.title || 'Completed activity'}</h3>
                        <small>{formatDate(item.created_at)}</small>
                      </div>

                      <div className="performance-history-score">
                        {item.score !== null && item.score !== undefined
                          ? `${Math.round(Number(item.score))}%`
                          : '—'}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

      </main>
    </div>
  );
}

export default MyProgress;
