
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import vervueMark from '../assets/vervue-mark.png';
import './Dashboard.css';

const API_URL = 'https://vervue.onrender.com';

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const features = [
    {
      icon: '📄',
      title: 'Resume Analyzer',
      description: 'Analyze your resume and discover areas for improvement.',
      color: 'lavender',
      path: '/resume-analyzer',
    },
    {
      icon: '🎯',
      title: 'Skill Assessment',
      description: 'Evaluate your skills and identify your strengths.',
      color: 'blue',
      path: '/skill-assessment',
    },
    {
      icon: '🎤',
      title: 'AI Mock Interview',
      description: 'Practice interviews and improve your confidence.',
      color: 'peach',
      path: '/ai-interview',
    },
    {
      icon: '💼',
      title: 'Job Compatibility',
      description: 'Discover jobs that match your skills and profile.',
      color: 'green',
      path: '/job-compatibility',
    },
  ];

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem('vervueToken');

      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await fetch(`${API_URL}/dashboard-summary`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.status === 401) {
          localStorage.removeItem('vervueToken');
          localStorage.removeItem('vervueUser');
          navigate('/login');
          return;
        }

        if (!response.ok) {
          throw new Error(data.error || 'Unable to load dashboard.');
        }

        setDashboardData(data);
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

    fetchDashboard();
  }, [navigate]);

  const handleLogout = async () => {
    const token = localStorage.getItem('vervueToken');

    try {
      await fetch(`${API_URL}/logout`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (err) {
      console.error('Logout request failed:', err);
    }

    localStorage.removeItem('vervueToken');
    localStorage.removeItem('vervueUser');
    navigate('/login');
  };

  const statistics = dashboardData?.statistics || {};

  const totalActivities =
    (statistics.resume_analyses || 0) +
    (statistics.skill_assessments || 0) +
    (statistics.interviews || 0);

  const resumeScore = Number(
  statistics.latest_resume_score || 0
);

const assessmentScore = Number(
  statistics.assessment_average || 0
);

const interviewScore = Number(
  statistics.interview_average || 0
);

const activeModules = [
  statistics.resume_analyses > 0,
  statistics.skill_assessments > 0,
  statistics.interviews > 0
].filter(Boolean).length;

const overallProgress = activeModules
  ? Math.round(
      (
        (statistics.resume_analyses > 0 ? resumeScore : 0) +
        (statistics.skill_assessments > 0 ? assessmentScore : 0) +
        (statistics.interviews > 0 ? interviewScore : 0)
      ) / activeModules
    )
  : 0;

  const candidateName = dashboardData?.user?.name || 'User';

  return (
    <div className="dashboard-page">

      <button
        className="dashboard-menu-toggle"
        onClick={() => setSidebarOpen(prev => !prev)}
        aria-label="Toggle workspace"
        aria-expanded={sidebarOpen}
      >
        <img src={vervueMark} alt="VERVUE" />
      </button>

      <aside className={`dashboard-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>

        <div className="dashboard-brand">
          <img src={vervueMark} alt="VERVUE logo" />
          <span>VERVUE</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <Link to="/dashboard" className="nav-item active">
            ▦ <span>Dashboard</span>
          </Link>

          <Link to="/resume-analyzer" className="nav-item">
            ▤ <span>Resume Analyzer</span>
          </Link>

          <Link to="/skill-assessment" className="nav-item">
            ◎ <span>Skill Assessment</span>
          </Link>

          <Link to="/ai-interview" className="nav-item">
            ◉ <span>AI Mock Interview</span>
          </Link>

          <Link to="/job-compatibility" className="nav-item">
            ▣ <span>Job Compatibility</span>
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <Link to="/my-profile" className="nav-item">
            ♙ <span>My Profile</span>
          </Link>

          <Link to="/my-progress" className="nav-item">
            ↗ <span>My Progress</span>
          </Link>

          <Link to="/my-activities" className="nav-item">
            ◷ <span>My Activities</span>
         </Link>

          <button
            type="button"
            className="nav-item"
            onClick={handleLogout}
          >
            ↪ <span>Log Out</span>
          </button>
        </div>

      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <p className="header-label">YOUR CAREER WORKSPACE</p>
            <h1>Dashboard</h1>
          </div>

          <div className="profile-shortcut">
            <div className="profile-avatar">
              {candidateName.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>Welcome, {candidateName}</strong>
              <p>Let's build your future</p>
            </div>
          </div>
        </header>

        <section className="dashboard-welcome">
          <div>
            <span className="welcome-tag">YOUR ALL-IN-ONE CAREER ECOSYSTEM</span>
            <h2>Your Career Journey<br />Starts Here.</h2>
            <p>
              Build your skills, strengthen your resume and prepare to
              achieve your career goals.
            </p>
          </div>

          <div className="welcome-decoration">✦</div>
        </section>

        <section className="overview-section">
          <div className="section-heading">
            <div>
              <h2>Your Overview</h2>
              <p>Keep track of your career preparation.</p>
            </div>
          </div>

          {loading && <p>Loading your career statistics...</p>}

          {error && (
            <p className="resume-error">{error}</p>
          )}

          {!loading && dashboardData && (
            <div className="overview-grid">

              <div className="overview-card">
                <span>📊</span>
                <p>Overall Progress</p>
                <h3>{overallProgress}%</h3>
                <small>
                  Average performance across {activeModules} active modules
                </small>
              </div>

              <div className="overview-card">
                <span>📝</span>
                <p>Assessments Completed</p>
                <h3>{statistics.skill_assessments || 0}</h3>
                <small>
                  {statistics.assessment_average || 0}% average score
                </small>
              </div>

              <div className="overview-card">
                <span>🎤</span>
                <p>Interviews Practiced</p>
                <h3>{statistics.interviews || 0}</h3>
                <small>
                  {statistics.interview_average || 0}% average score
                </small>
              </div>

            </div>
          )}
        </section>

        <section className="tools-section">
          <div className="section-heading">
            <div>
              <h2>Explore Your Career Tools</h2>
              <p>Everything you need to become career-ready.</p>
            </div>
          </div>

          <div className="tools-grid">

            {features.map((feature) => (
              <div className="tool-card" key={feature.title}>

                <div className={`tool-icon ${feature.color}`}>
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                {feature.path ? (
                  <Link to={feature.path} className="tool-action">
                    Explore Now →
                  </Link>
                ) : (
                  <span className="tool-action">
                    Coming Soon
                  </span>
                )}

              </div>
            ))}

          </div>
        </section>

        <footer className="dashboard-footer">
          © 2026 VERVUE. Know Your Skills. Ace Your Interview. Shape Your Career.
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
