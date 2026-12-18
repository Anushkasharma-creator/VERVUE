
import './App.css'
import vervueMark from './assets/vervue-mark.png'
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import SkillAssessment from './pages/SkillAssessment';
import AIInterview from './pages/AIInterview';
import MyActivities from './pages/MyActivities';
import MyProgress from './pages/MyProgress';
import MyProfile from './pages/MyProfile';
import JobCompatibility from './pages/JobCompatibility';


const features = [
  {
    number: '01',
    icon: '📄',
    title: 'Resume Analyzer',
    description:
      'Discover how strong your resume is and get practical suggestions to improve it.',
    tag: 'Build a stronger resume',
  },
  {
    number: '02',
    icon: '🧠',
    title: 'Skill Assessment',
    description:
      'Test your knowledge, identify your strengths and understand your skill gaps.',
    tag: 'Know your skills',
  },
  {
    number: '03',
    icon: '🎤',
    title: 'AI Mock Interview',
    description:
      'Practice real-world interview questions and receive feedback to improve.',
    tag: 'Practice with confidence',
  },
  {
    number: '04',
    icon: '🎯',
    title: 'Job Compatibility',
    description:
      'Explore suitable opportunities and discover how your skills match job requirements.',
    tag: 'Find your direction',
  },
]

function LandingPage() {
  return (
    <div className="app">
      <header className="navbar">
        <a href="#" className="brand">
          <img src={vervueMark} alt="VERVUE logo" className="brand-mark" />
          <span>VERVUE</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login-button">
            Log in
          </Link>

          <Link to="/register" className="nav-cta">
           Get Started <span>↗</span>
         </Link>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot"></span>
              YOUR ALL-IN-ONE CAREER ECOSYSTEM
            </div>

            <h1>
              Your Career.
              <br />
              Your <span>Potential.</span>
              <br />
              Your Future.
            </h1>

            <p className="hero-description">
              Everything you need to prepare for your career journey.
              Improve your resume, discover your skills, practice interviews
              and find opportunities that match your potential.
            </p>

            <div className="hero-buttons">
              <Link to="/register" className="primary-button">
               Get Started <span>→</span>
             </Link>

              <a href="#features" className="secondary-button">
                Explore Features <span>↓</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="note-star">✦</span>
              One platform. Four ways to move forward.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="visual-card">
              <div className="visual-top">
                <span className="visual-label">YOUR CAREER JOURNEY</span>
                <span className="visual-status">● YOUR NEXT STEP</span>
              </div>

              <div className="visual-heading">
                <img
  src={vervueMark}
  alt="VERVUE V symbol with star"
  className="visual-v"
/>
                <div>
                  <h2>Shape your future.</h2>
                  <p>Make every step count.</p>
                </div>
              </div>

              <div className="journey-list">
                <div className="journey-item">
                  <span className="journey-icon">01</span>
                  <div>
                    <strong>Build your resume</strong>
                    <small>Showcase your potential</small>
                  </div>
                  <span className="journey-arrow">↗</span>
                </div>

                <div className="journey-item">
                  <span className="journey-icon">02</span>
                  <div>
                    <strong>Discover your skills</strong>
                    <small>Understand your strengths</small>
                  </div>
                  <span className="journey-arrow">↗</span>
                </div>

                <div className="journey-item">
                  <span className="journey-icon">03</span>
                  <div>
                    <strong>Practice interviews</strong>
                    <small>Prepare with confidence</small>
                  </div>
                  <span className="journey-arrow">↗</span>
                </div>

                <div className="journey-item">
                  <span className="journey-icon">04</span>
                  <div>
                    <strong>Explore opportunities</strong>
                    <small>Find your career match</small>
                  </div>
                  <span className="journey-arrow">↗</span>
                </div>
              </div>

              <div className="visual-footer">
                <span>KNOW YOUR SKILLS.</span>
                <span>SHAPE YOUR CAREER.</span>
              </div>
            </div>

            <div className="floating-star">✦</div>
            <div className="floating-circle"></div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-eyebrow">WHAT VERVUE OFFERS</span>
            <h2>Everything you need. <span>All in one place.</span></h2>
            <p>
              Four independent tools designed to help you take control of
              your career preparation.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-card-top">
                  <span className="feature-number">{feature.number}</span>
                  <span className="feature-icon">{feature.icon}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-tag">
                  {feature.tag} <span>↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="closing-section" id="about">
          <span className="section-eyebrow">YOUR JOURNEY STARTS HERE</span>
          <h2>Know your potential.<br /><span>Shape your career.</span></h2>
          <p>Your next opportunity begins with your next step.</p>
          <Link to="/register" className="primary-button">
           Begin Your Journey <span>→</span>
          </Link>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="brand footer-brand">
          <img src={vervueMark} alt="VERVUE logo" className="brand-mark" />
          <span>VERVUE</span>
        </a>
        <p>Know Your Skills. Ace Your Interview. Shape Your Career.</p>
        <span className="copyright">© 2026 VERVUE</span>
      </footer>
    </div>
  )
}

function App() {
  return (
  <Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
  <Route path="/skill-assessment" element={<SkillAssessment />} />
  <Route path="/ai-interview" element={<AIInterview />} />
  <Route path="/my-activities" element={<MyActivities />} />
  <Route path="/my-progress" element={<MyProgress />} />
  <Route path="/my-profile" element={<MyProfile />} />
  <Route path="/job-compatibility" element={<JobCompatibility />} />
  <Route path="*" element={<LandingPage />} />
  
</Routes>
  );
}

export default App;
