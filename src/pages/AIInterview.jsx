
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import vervueMark from '../assets/vervue-mark.png';
import './ResumeAnalyzer.css';
import './AIInterview.css';

const API_URL = 'https://vervue.onrender.com';

function AIInterview() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [role, setRole] = useState('');
  const [interviewType, setInterviewType] = useState('Mixed');
  const [difficulty, setDifficulty] = useState('Medium');
  const [screen, setScreen] = useState('setup');

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [answers, setAnswers] = useState([]);
  const [evaluation, setEvaluation] = useState(null);
  const [report, setReport] = useState(null);
  const [savingReport, setSavingReport] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [speaking, setSpeaking] = useState(false);

  const recognitionRef = useRef(null);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = 15;
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  
const startInterview = async () => {
  setLoading(true);
  setError('');

  try {
    const response = await fetch(`${API_URL}/generate-interview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        role,
        level: difficulty,
        question_count: 1,
        target_question_number: 1,
        previous_answers: [],
        interview_type: interviewType
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Unable to generate the first question.');
    }

    const firstQuestion = data.question || data.questions?.[0];

    if (!firstQuestion?.question) {
      throw new Error('The AI returned an invalid question. Please try again.');
    }

    setQuestions([firstQuestion]);
    setCurrentIndex(0);
    setAnswers([]);
    setAnswer('');
    setEvaluation(null);
    setReport(null);
    setScreen('interview');

  } catch (err) {
    setError(err.message || 'Unable to connect to the AI service.');
  } finally {
    setLoading(false);
  }
};


  const submitAnswer = async () => {
    if (!answer.trim()) {
      setError('Please enter your answer before continuing.');
      return;
    }

    setLoading(true);
    setError('');

    try {
     const response = await fetch(`${API_URL}/evaluate-answer`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    role,
    question: currentQuestion.question,
    answer: answer.trim(),
    interview_type: interviewType
  })
});
      

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to evaluate your answer.');
      }

      const result = data.evaluation;

      const completedAnswer = {
        question_id: currentQuestion.id,
        question: currentQuestion.question,
        type: currentQuestion.type,
        answer: answer.trim(),
        evaluation: result
      };

      setAnswers(previous => [...previous, completedAnswer]);
      setEvaluation(result);
      setScreen('feedback');

    } catch (err) {
      setError(err.message || 'Answer evaluation failed.');
    } finally {
      setLoading(false);
    }
  };

 
const moveToNextQuestion = async () => {
  if (currentIndex >= 14) {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/generate-interview-report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          level: difficulty,
          interview_type: interviewType,
          answers
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to generate your report.');
      }

      setReport(data.report);
setScreen('report');

setSavingReport(true);
setSaveMessage('');
setSaveError('');

try {
  const token = localStorage.getItem('vervueToken');

  if (!token) {
    throw new Error('Please log in to save your interview report.');
  }

  const saveResponse = await fetch(`${API_URL}/save-interview`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      role,
      difficulty,
      interview_type: interviewType,
      answers,
      report: data.report
    })
  });

  const saveData = await saveResponse.json();

  if (!saveResponse.ok) {
    throw new Error(saveData.error || 'Unable to save interview report.');
  }

  setSaveMessage('Your interview report has been saved successfully.');

} catch (saveErr) {
  setSaveError(saveErr.message || 'Unable to save interview report.');
} finally {
  setSavingReport(false);
}

    } catch (err) {
      setError(err.message || 'Unable to generate the final report.');
    } finally {
      setLoading(false);
    }

    return;
  }

  setLoading(true);
  setError('');

  try {
    const recentScores = answers
      .slice(-3)
      .map(item => Number(item.evaluation?.score || 0));

    const averageScore = recentScores.length
      ? recentScores.reduce((sum, score) => sum + score, 0) / recentScores.length
      : 0;

    let adaptiveLevel = difficulty;

    if (recentScores.length >= 2) {
      if (averageScore >= 8) {
        adaptiveLevel = difficulty === 'Easy' ? 'Medium' : 'Difficult';
      } else if (averageScore < 5) {
        adaptiveLevel = difficulty === 'Difficult' ? 'Medium' : 'Easy';
      }
    }

    const nextNumber = currentIndex + 2;

    const response = await fetch(`${API_URL}/generate-interview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        role,
        level: adaptiveLevel,
        question_count: 1,
        target_question_number: nextNumber,
        previous_answers: answers,
        interview_type: interviewType
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Unable to generate the next question.');
    }

    const nextQuestion = data.question || data.questions?.[0];

    if (!nextQuestion?.question) {
      throw new Error('The AI returned an invalid question. Please retry.');
    }

    setQuestions(previous => [...previous, nextQuestion]);
    setCurrentIndex(previous => previous + 1);
    setAnswer('');
    setEvaluation(null);
    setScreen('interview');

  } catch (err) {
    setError(err.message || 'Unable to generate the next question.');
  } finally {
    setLoading(false);
  }
};


  const startSpeechRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError('Speech recognition is not supported in this browser. Please use Google Chrome or type your answer.');
      return;
    }

    if (speaking && recognitionRef.current) {
      recognitionRef.current.stop();
      setSpeaking(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = 'en-IN';
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = event => {
      let transcript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript + ' ';
        }
      }

      if (transcript) {
        setAnswer(previous =>
          previous ? previous + ' ' + transcript.trim() : transcript.trim()
        );
      }
    };

    recognition.onerror = () => {
      setSpeaking(false);
      setError('Speech recognition encountered an issue. You can type your answer instead.');
    };

    recognition.onend = () => {
      setSpeaking(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setSpeaking(true);
    setError('');
  };


const quitInterview = () => {
  const confirmQuit = window.confirm(
    'Are you sure you want to quit this interview? Your current progress will be lost.'
  );

  if (!confirmQuit) return;

  if (recognitionRef.current) {
    recognitionRef.current.stop();
    recognitionRef.current = null;
  }

  setSpeaking(false);
  restartInterview();
};


  const restartInterview = () => {
    setScreen('setup');
    setQuestions([]);
    setAnswers([]);
    setCurrentIndex(0);
    setAnswer('');
    setEvaluation(null);
    setReport(null);
    setError('');
    setSavingReport(false);
    setSaveMessage('');
    setSaveError('');
  };

  return (
    <div className={`resume-page ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>

      <aside className="resume-sidebar">
        <button
          type="button"
          className="resume-brand resume-brand-toggle"
          onClick={() => setSidebarOpen(previous => !previous)}
          aria-label="Toggle sidebar"
          aria-expanded={sidebarOpen}
        >
          <img src={vervueMark} alt="VERVUE logo" />
          <span>VERVUE</span>
        </button>

        <p className="resume-sidebar-label">WORKSPACE</p>

        <nav className="resume-nav">
          <Link to="/dashboard">▦ <span>Dashboard</span></Link>
          <Link to="/resume-analyzer">▤ <span>Resume Analyzer</span></Link>
          <Link to="/skill-assessment">◎ <span>Skill Assessment</span></Link>
          <Link to="/ai-interview" className="resume-active">◉ <span>AI Mock Interview</span></Link>
          <a href="#jobs">▣ <span>Job Compatibility</span></a>
        </nav>

        <div className="resume-sidebar-bottom">
          <a href="#profile">♙ <span>My Profile</span></a>
          <a href="#progress">↗ <span>My Progress</span></a>
          <a href="#activities">◷ <span>My Activities</span></a>
        </div>
      </aside>

      <main className="resume-main ai-interview-main">

        <header className="ai-page-header">
          <div>
            <span className="ai-eyebrow">VERVUE CAREER WORKSPACE</span>
            <h1>AI Mock Interview</h1>
            <p>Practice interviews, build confidence and improve your answers.</p>
          </div>
          <div className="ai-header-icon">🎤</div>
        </header>

        {error && (
          <div className="ai-error">
            <strong>Something went wrong</strong>
            <p>{error}</p>
          </div>
        )}

        {screen === 'setup' && (
          <section className="ai-setup-card">

            <div className="ai-section-heading">
              <div>
                <span className="ai-step-label">STEP 01</span>
                <h2>Set Up Your Interview</h2>
                <p>Choose your preferences before starting your practice session.</p>
              </div>
              <span className="ai-setup-badge">Personalized Practice</span>
            </div>

            <label className="ai-label">Job Role</label>
            <select
              className="ai-select"
              value={role}
              onChange={event => setRole(event.target.value)}
            >
              <option value="">Select your preferred job role</option>
              <option value="Software Developer">Software Developer</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="Python Developer">Python Developer</option>
              <option value="Cybersecurity Analyst">Cybersecurity Analyst</option>
              <option value="General Fresher Interview">General Fresher Interview</option>
            </select>

            <label className="ai-label">Interview Type</label>
            <div className="ai-choice-grid">
              {['Technical', 'HR', 'Mixed'].map(type => (
                <button
                  type="button"
                  key={type}
                  className={`ai-choice ${interviewType === type ? 'selected' : ''}`}
                  onClick={() => setInterviewType(type)}
                >
                  {type}
                  <span>
                    {type === 'Technical' && 'Technical knowledge'}
                    {type === 'HR' && 'Communication and behaviour'}
                    {type === 'Mixed' && 'Technical + HR questions'}
                  </span>
                </button>
              ))}
            </div>

            <label className="ai-label">Difficulty Level</label>
            <div className="ai-difficulty-row">
              {['Easy', 'Medium', 'Difficult'].map(level => (
                <button
                  type="button"
                  key={level}
                  className={`ai-difficulty ${difficulty === level ? 'selected' : ''}`}
                  onClick={() => setDifficulty(level)}
                >
                  {level}
                </button>
              ))}
            </div>

            <label className="ai-label">Number of Questions</label>
            <div className="ai-question-count">
              <strong>15 Questions</strong>
              <span>Full-length personalized mock interview</span>
            </div>

            <div className="ai-info">
              <strong>Before you begin</strong>
              <p>
                Find a quiet place, read each question carefully and answer
                independently. Your feedback will help you identify areas
                for improvement. Your interview is conducted as a current-page
                session, so avoid refreshing or leaving the page.
              </p>
            </div>

            <button
              type="button"
              className="ai-primary-btn"
              disabled={!role || loading}
              onClick={() => setScreen('ready')}
            >
              Continue to Interview →
            </button>

            {!role && <p className="ai-hint">Select a job role to continue.</p>}
          </section>
        )}

        {screen === 'ready' && (
          <section className="ai-setup-card">
            <span className="ai-step-label">YOUR INTERVIEW SETTINGS</span>
            <h2>You're ready to begin!</h2>

            <div className="ai-summary">
              <p><strong>Job Role:</strong> {role}</p>
              <p><strong>Interview Type:</strong> {interviewType}</p>
              <p><strong>Difficulty:</strong> {difficulty}</p>
              <p><strong>Questions:</strong> 15</p>
            </div>

            <div className="ai-info">
              <strong>Interview session notice</strong>
              <p>
                Your answers and progress are held for this page session.
                Do not refresh or close this page until you finish.
              </p>
            </div>

            <div className="ai-action-row">
              <button
                type="button"
                className="ai-secondary-btn"
                onClick={() => setScreen('setup')}
                disabled={loading}
              >
                ← Edit Settings
              </button>

              <button
                type="button"
                className="ai-primary-btn"
                onClick={startInterview}
                disabled={loading}
              >
                {loading ? 'Generating First Question...' : 'Start Interview →'}
              </button>
            </div>
          </section>
        )}

        {screen === 'interview' && currentQuestion && (
          <section className="ai-setup-card">

            <div className="ai-interview-top">
              <div>
                <span className="ai-step-label">LIVE MOCK INTERVIEW</span>
                <h2>{role}</h2>
                <p>{difficulty} Level · {interviewType} Interview</p>
              </div>
              <div className="ai-question-number">
                {currentIndex + 1} / {totalQuestions}
              </div>
            </div>

            <div className="ai-action-row">
             <button
               type="button"
               className="ai-secondary-btn"
               onClick={quitInterview}
               disabled={loading}
             >
               ✕ Quit Interview
             </button>
           </div>

            <div className="ai-progress-track">
              <div
                className="ai-progress-fill"
                style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>

            <div className="ai-question-card">
              <span className="ai-question-type">{currentQuestion.type}</span>
              <h2>{currentQuestion.question}</h2>
            </div>

            <label className="ai-label">Your Answer</label>
            <textarea
              className="ai-answer-box"
              value={answer}
              onChange={event => setAnswer(event.target.value)}
              placeholder="Type your answer here..."
              rows={7}
              disabled={loading}
            />

            <div className="ai-answer-tools">
              <span>{answer.trim().length} characters</span>
              <button
                type="button"
                className={`ai-speech-btn ${speaking ? 'recording' : ''}`}
                onClick={startSpeechRecognition}
                disabled={loading}
              >
                {speaking ? '■ Stop Speaking' : '🎙 Answer with Voice'}
              </button>
            </div>

            <button
              type="button"
              className="ai-primary-btn"
              onClick={submitAnswer}
              disabled={loading || !answer.trim()}
            >
              {loading ? 'Evaluating Answer...' : 'Submit Answer →'}
            </button>

            <p className="ai-hint">
              Your answer will be evaluated by AI before moving to the next question.
            </p>
          </section>
        )}

        {screen === 'feedback' && evaluation && (
          <section className="ai-setup-card">

            <span className="ai-step-label">ANSWER EVALUATION</span>
            <h2>Feedback on Your Answer</h2>

            <div className="ai-score-panel">
              <span>Your Score</span>
              <strong>{evaluation.score}<small>/10</small></strong>
            </div>

            <div className="ai-feedback-section">
              <h3>Overall Feedback</h3>
              <p>{evaluation.feedback}</p>
            </div>

            <div className="ai-feedback-grid">
              <div>
                <h3>Strengths</h3>
                <ul>
                  {(evaluation.strengths || []).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3>Areas to Improve</h3>
                <ul>
                  {(evaluation.improvements || []).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ai-feedback-section">
              <h3>Sample Improved Answer</h3>
              <p>{evaluation.sample_answer}</p>
            </div>

            <div className="ai-action-row">
              <span className="ai-hint">
                {currentIndex + 1} of {totalQuestions} completed
              </span>

              <button
                type="button"
                className="ai-secondary-btn"
                onClick={quitInterview}
                disabled={loading}
              >
                ✕ Quit Interview
              </button>

              <button
                type="button"
                className="ai-primary-btn"
                onClick={moveToNextQuestion}
                disabled={loading}
              >
                {loading
                  ? (currentIndex === 14 ? 'Generating Report...' : 'Generating Next Question...')
                  : currentIndex === totalQuestions - 1
                    ? 'Generate Final Report →'
                    : 'Next Question →'}
              </button>
            </div>

            {error && <p className="ai-error-text">{error}</p>}
          </section>
        )}

        {screen === 'report' && report && (
          <section className="ai-setup-card">

            <span className="ai-step-label">INTERVIEW COMPLETED</span>
            <h2>Your Interview Performance Report</h2>
            <p className="ai-report-subtitle">
              Here's your overall performance for the {role} interview.
            </p>

            <div className="ai-final-score">
              <span>Overall Score</span>
              <strong>{report.overall_score}<small>/100</small></strong>
              <span>{report.performance}</span>
            </div>

            <div className="ai-feedback-section">
              <h3>Performance Summary</h3>
              <p>{report.summary}</p>
            </div>

            <div className="ai-feedback-grid">
              <div>
                <h3>Your Strengths</h3>
                <ul>
                  {(report.strengths || []).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3>Areas to Improve</h3>
                <ul>
                  {(report.areas_to_improve || []).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ai-feedback-section">
              <h3>Recommendations</h3>
              <ul>
                {(report.recommendations || []).map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            {savingReport && (
             <p className="ai-hint">Saving your interview report...</p>
            )}

            {saveMessage && (
             <p className="ai-save-status">✓ {saveMessage}</p>
            )}

            {saveError && (
             <p className="ai-error-text">{saveError}</p>
            )}

            <div className="ai-info">
              <strong>Interview completed successfully!</strong>
              <p>You completed all 15 questions. Keep practising to improve your interview performance.</p>
            </div>

            <button
              type="button"
              className="ai-primary-btn"
              onClick={restartInterview}
            >
              Start a New Interview ↻
            </button>
          </section>
        )}

      </main>
    </div>
  );
}

export default AIInterview;
