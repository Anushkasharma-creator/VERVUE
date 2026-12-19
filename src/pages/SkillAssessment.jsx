

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import vervueMark from '../assets/vervue-mark.png';
import './ResumeAnalyzer.css';
import './SkillAssessment.css';

import questionBank from "./questions";

const API_URL = 'https://vervue.onrender.com';

const categories = [
  'All Categories',
  'Programming Fundamentals',
  'Python',
  'Java',
  'Web Development',
  'Database Management',
  'Computer Networks'
];

function SkillAssessment() {
  
const [category, setCategory] = useState('All Categories');
const [difficulty, setDifficulty] = useState('All Levels');
const [quiz, setQuiz] = useState([]);
const [answers, setAnswers] = useState({});
const [current, setCurrent] = useState(0);
const [screen, setScreen] = useState('setup');

const [showSubmit, setShowSubmit] = useState(false);
const [sidebarOpen, setSidebarOpen] = useState(false);

const [savingResult, setSavingResult] = useState(false);
const [saveMessage, setSaveMessage] = useState('');
const [saveError, setSaveError] = useState('');



  const availableQuestions = useMemo(() => {
    const selectedCategories = category === 'All Categories'
      ? Object.keys(questionBank)
      : [category];

    const selectedLevels = difficulty === 'All Levels'
      ? ['Easy', 'Medium', 'Difficult']
      : [difficulty];

    return selectedCategories.flatMap(categoryName =>
      selectedLevels.flatMap(level =>
        (questionBank[categoryName]?.[level] || []).map(question => ({
          ...question,
          category: categoryName,
          difficulty: level
        }))
      )
    );
  }, [category, difficulty]);


<div className="assessment-instructions">
  <h3>Before You Begin</h3>

  <ul>
    <li>Your assessment contains 50 multiple-choice questions.</li>
    <li>Each question has four options, with only one correct answer.</li>
    <li>Select the best answer for every question.</li>
    <li>You can navigate between questions before submitting.</li>
    <li>Your score and performance report will appear after submission.</li>
    <li>Once you leave or refresh this assessment, your current attempt will be reset.</li>
    <li>Choose your answers independently without external assistance.</li>
  </ul>

  <p>
    <strong>Important:</strong> Your answers and progress are not saved
    after you leave or refresh the assessment.
  </p>
</div>


  const startQuiz = () => {
    // A focused session contains up to 50 questions.
    // Selecting one category and one level gives its exact 50-question set.
    const selected = [...availableQuestions]
      .sort(() => Math.random() - 0.5)
      .slice(0, 50);
    setQuiz(selected);
    setAnswers({});
    setCurrent(0);
    setScreen('quiz');
    setShowSubmit(false);
  };

  const submitQuiz = async () => {
  setShowSubmit(false);
  setSavingResult(true);
  setSaveMessage('');
  setSaveError('');

  const token = localStorage.getItem('vervueToken');

  try {
    if (!token) {
      throw new Error('Please log in before submitting your assessment.');
    }

    const categoryBreakdown = {};

    quiz.forEach((q, index) => {
      const name = q.category;

      if (!categoryBreakdown[name]) {
        categoryBreakdown[name] = {
          total: 0,
          correct: 0
        };
      }

      categoryBreakdown[name].total++;

      if (answers[index] === q.answer) {
        categoryBreakdown[name].correct++;
      }
    });

    const response = await fetch(`${API_URL}/save-assessment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        category,
        difficulty,
        total_questions: quiz.length,
        correct_answers: score,
        attempted_questions: attempted,
        accuracy,
        score_percentage: Math.round(
          (score / Math.max(quiz.length, 1)) * 100
        ),
        performance: levelText,
        category_breakdown: categoryBreakdown
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Unable to save assessment.');
    }

    setSaveMessage('Your assessment result has been saved successfully.');

  } catch (err) {
    setSaveError(err.message);
  } finally {
    setSavingResult(false);
    setScreen('results');
  }
};

  const score = quiz.filter((q, i) => answers[i] === q.answer).length;
  const attempted = Object.keys(answers).length;
  const accuracy = attempted ? Math.round((score / attempted) * 100) : 0;
  const incorrectQuestions = quiz.map((q, i) => ({ ...q, oldIndex: i }))
    .filter(q => answers[q.oldIndex] !== q.answer);

  const retryIncorrect = () => {
    setQuiz(incorrectQuestions);
    setAnswers({});
    setCurrent(0);
    setScreen('quiz');
  };

  const getSuggestions = () => {
    const wrongByCategory = {};
    quiz.forEach((q, i) => {
      if (answers[i] !== q.answer) {
        wrongByCategory[q.category] = (wrongByCategory[q.category] || 0) + 1;
      }
    });

    const weakest = Object.entries(wrongByCategory).sort((a, b) => b[1] - a[1]);
    if (!weakest.length) return ['Excellent work! Keep practising with harder questions to maintain your progress.'];
    return weakest.slice(0, 3).map(([name, count]) =>
      `Revise ${name}: review the core concepts and practise more questions in this area (${count} incorrect ${count === 1 ? 'answer' : 'answers'}).`
    );
  };

  const levelText = score / Math.max(quiz.length, 1) >= 0.8
    ? 'Strong performance'
    : score / Math.max(quiz.length, 1) >= 0.5
      ? 'Good progress'
      : 'Keep practising';

  return (
    <div className={`resume-page ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
      <aside className="resume-sidebar">

  <button
  type="button"
  className="resume-brand resume-brand-toggle"
  onClick={() => setSidebarOpen(prev => !prev)}
  aria-label="Toggle sidebar"
>
  <img src={vervueMark} alt="VERVUE logo" />
  <span>VERVUE</span>
</button>

  <p className="resume-sidebar-label">WORKSPACE</p>

  <nav className="resume-nav">
    <Link to="/dashboard">
      ▦ <span>Dashboard</span>
    </Link>

    <Link to="/resume-analyzer">
      ▤ <span>Resume Analyzer</span>
    </Link>

    <Link to="/skill-assessment" className="resume-active">
      ◎ <span>Skill Assessment</span>
    </Link>

    <Link to="/ai-interview">
  ◉ <span>AI Mock Interview</span>
</Link>

    <a href="#jobs">▣ <span>Job Compatibility</span></a>
  </nav>

  <div className="resume-sidebar-bottom">
    <a href="#profile">♙ <span>My Profile</span></a>
    <a href="#progress">↗ <span>My Progress</span></a>
    <a href="#activities">◷ <span>My Activities</span></a>
  </div>

</aside>

      <main className="resume-main skill-main">
        <header className="resume-header">
        
          <div>
            <span>YOUR CAREER TOOLS</span>
            <h1>Skill Assessment</h1>
            <p>Discover your strengths. Identify your potential.</p>
          </div>
          <Link to="/dashboard" className="resume-back">← Dashboard</Link>
        </header>

        {screen === 'setup' && (
          <>
            <section className="resume-intro skill-intro">
              <div>
                <span className="resume-tag">TEST YOUR KNOWLEDGE</span>
                <h2>Discover What<br />You're Capable Of.</h2>
                <p>Evaluate your technical knowledge, understand your strengths and discover the skills you can improve.</p>
              </div>
              <div className="skill-target">🎯</div>
            </section>

            <section className="skill-setup-card">
              <div className="skill-section-heading">
                <div>
                  <span className="resume-tag">LET'S GET STARTED</span>
                  <h2>Set Up Your Assessment</h2>
                  <p>Choose the topics and difficulty level you want to practise.</p>
                </div>
                <div className="skill-total-badge">{Math.min(50, availableQuestions.length)} questions</div>
              </div>

              <label className="skill-label">Choose a category</label>
              <div className="skill-category-grid">
                {categories.map(item => (
                  <button
                    key={item}
                    className={`skill-category-option ${category === item ? 'selected' : ''}`}
                    onClick={() => setCategory(item)}
                  >
                    <span>{item === 'All Categories' ? '✦' : item === 'Python' ? '🐍' : item === 'Java' ? '☕' : item === 'Web Development' ? '🌐' : item === 'Database Management' ? '🗄️' : item === 'Computer Networks' ? '🔗' : '💻'}</span>
                    {item}
                  </button>
                ))}
              </div>

              <label className="skill-label">Select difficulty</label>
              <div className="skill-difficulty-row">
                {['All Levels', 'Easy', 'Medium', 'Difficult'].map(item => (
                  <button key={item} onClick={() => setDifficulty(item)}
                    className={`skill-difficulty-option ${difficulty === item ? 'selected' : ''}`}>
                    {item}
                  </button>
                ))}
              </div>

              <div className="skill-assessment-info">
                <span>✓ Multiple-choice questions</span>
                <span>✓ Instant result analysis</span>
                <span>✓ Personalised suggestions</span>
              </div>

              <button className="skill-primary-btn" onClick={startQuiz} disabled={!availableQuestions.length}>
                Start Assessment <span>→</span>
              </button>
              <p className="skill-note">Your assessment will contain up to {Math.min(50, availableQuestions.length)} questions. A single category and difficulty gives you its complete 50-question set.</p>
            </section>
          </>
        )}

        {screen === 'quiz' && quiz.length > 0 && (
          <section className="skill-quiz-card">
            <div className="skill-quiz-top">
              <div>
                <span className="resume-tag">SKILL ASSESSMENT</span>
                <h2>{category === 'All Categories' ? 'Technical Knowledge Test' : category}</h2>
              </div>
              <button className="skill-exit-btn" onClick={() => setScreen('setup')}>Exit assessment</button>
            </div>

            <div className="skill-progress-line">
              <div style={{ width: `${((current + 1) / quiz.length) * 100}%` }} />
            </div>
            <div className="skill-question-meta">
              <span>Question {current + 1} of {quiz.length}</span>
              <span>{quiz[current].category} · {quiz[current].difficulty}</span>
            </div>

            <h2 className="skill-question">{quiz[current].question}</h2>
            <div className="skill-options">
              {quiz[current].options.map((option, index) => (
                <button key={index}
                  className={`skill-option ${answers[current] === index ? 'chosen' : ''}`}
                  onClick={() => setAnswers(prev => ({ ...prev, [current]: index }))}>
                  <span className="skill-option-letter">{String.fromCharCode(65 + index)}</span>
                  {option}
                  {answers[current] === index && <span className="skill-selected-mark">✓</span>}
                </button>
              ))}
            </div>

            <div className="skill-quiz-bottom">
              <button className="skill-secondary-btn" disabled={current === 0} onClick={() => setCurrent(v => v - 1)}>
                ← Previous
              </button>
              <span>{Object.keys(answers).length} of {quiz.length} answered</span>
              {current < quiz.length - 1 ? (
                <button className="skill-primary-btn skill-next-btn" onClick={() => setCurrent(v => v + 1)}>
                  Next Question →
                </button>
              ) : (
                <button className="skill-primary-btn skill-next-btn" onClick={() => setShowSubmit(true)}>
                  Submit Assessment
                </button>
              )}
            </div>

            <div className="skill-question-nav">
              <p>Question navigator</p>
              <div>
                {quiz.map((q, index) => (
                  <button key={q.id + index}
                    className={`${current === index ? 'active' : ''} ${answers[index] !== undefined ? 'answered' : ''}`}
                    onClick={() => setCurrent(index)}>
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {screen === 'results' && (
          <section className="skill-results">
            <div className="skill-result-heading">
              {savingResult && (
                <p>Saving your assessment...</p>
              )}

              {saveMessage && (
                <p className="skill-save-status">{saveMessage}</p>
              )}

              {saveError && (
                <p className="resume-error">{saveError}</p>
              )}

              <span className="resume-tag">ASSESSMENT COMPLETED</span>
              <h2>Your Performance Report</h2>
              <p>{levelText} — every assessment is an opportunity to improve.</p>
            </div>

            <div className="skill-score-card">
              <div className="skill-score-circle">
                <strong>{Math.round((score / Math.max(quiz.length, 1)) * 100)}%</strong>
                <span>Overall score</span>
              </div>
              <div className="skill-score-details">
                <h3>{levelText}</h3>
                <p>You answered {score} out of {quiz.length} questions correctly.</p>
                <div className="skill-score-stats">
                  <div><strong>{score}</strong><span>Correct</span></div>
                  <div><strong>{quiz.length - score}</strong><span>Incorrect</span></div>
                  <div><strong>{accuracy}%</strong><span>Accuracy</span></div>
                </div>
              </div>
            </div>

            <div className="skill-review-card">
              <h3>Answer Review</h3>
              {quiz.map((q, index) => {
                const isCorrect = answers[index] === q.answer;
                return (
                  <div className="skill-review-item" key={q.id + index}>
                    <div className="skill-review-title">
                      <strong>Q{index + 1}. {q.question}</strong>
                      <span className={isCorrect ? 'correct-label' : 'incorrect-label'}>
                        {isCorrect ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>
                    <p>Your answer: {answers[index] === undefined ? 'Not answered' : q.options[answers[index]]}</p>
                    {!isCorrect && <p>Correct answer: <strong>{q.options[q.answer]}</strong></p>}
                    <p className="skill-explanation">{q.explanation}</p>
                  </div>
                );
              })}
            </div>

            <div className="skill-feedback-grid">
              <div className="skill-feedback-card">
                <h3>Strengths</h3>
                {quiz.filter((q, i) => answers[i] === q.answer).length > 0 ? (
                  <ul>{[...new Set(quiz.filter((q, i) => answers[i] === q.answer).map(q => q.category))].map(item => <li key={item}>{item}</li>)}</ul>
                ) : <p>Keep practising to build your strengths.</p>}
              </div>
              <div className="skill-feedback-card">
                <h3>Areas to Improve</h3>
                {getSuggestions().map(item => <p key={item}>{item}</p>)}
              </div>
            </div>

            {saveMessage && (
              <p className="skill-save-status">
                ✓ {saveMessage}
              </p>
            )}

             {saveError && (
               <p className="resume-error">
                {saveError}
              </p>
              )}

            <div className="skill-result-actions">
              {incorrectQuestions.length > 0 && (
                <button className="skill-primary-btn" onClick={retryIncorrect}>Retry Incorrect Questions ↻</button>
              )}
              <button className="skill-secondary-btn" onClick={() => setScreen('setup')}>Start New Assessment</button>
            </div>
          </section>
        )}
      </main>

      {showSubmit && (
        <div className="skill-modal-backdrop">
          <div className="skill-submit-modal">
            <h2>Submit your assessment?</h2>
            <p>You have answered {attempted} out of {quiz.length} questions. Unanswered questions will be marked incorrect.</p>
            <div>
              <button className="skill-secondary-btn" onClick={() => setShowSubmit(false)}>Continue test</button>
              <button
                className="skill-primary-btn"
                onClick={submitQuiz}
                disabled={savingResult}
              >
                {savingResult ? 'Saving...' : 'Submit now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SkillAssessment;