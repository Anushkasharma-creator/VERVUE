
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import vervueMark from '../assets/vervue-mark.png';
import './ResumeAnalyzer.css';

function ResumeAnalyzer() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [analysis, setAnalysis] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const allowedTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ];

      if (!allowedTypes.includes(file.type)) {
        alert('Please upload a PDF or DOCX file.');
        e.target.value = '';
        return;
      }

      setSelectedFile(file);
setAnalysis(null);
setExtractedText('');
setError('');
    }
  };


const handleAnalyze = async () => {
  if (!selectedFile) {
    alert('Please select a resume first.');
    return;
  }

  const token = localStorage.getItem('vervueToken');

  if (!token) {
    setError('Please log in before analyzing your resume.');
    return;
  }

  const formData = new FormData();
  formData.append('resume', selectedFile);

  setLoading(true);
  setError('');
  setExtractedText('');
  setAnalysis(null);

  try {
    const response = await fetch(
      'https://vervue.onrender.com/analyze-resume',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Resume analysis failed.');
    }

    setExtractedText(data.extracted_text);
    setAnalysis(data.analysis);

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


  return (
    <div className={`resume-page ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
      <aside className="resume-sidebar">

  <button
    type="button"
    className="resume-brand resume-brand-toggle"
    onClick={() => setSidebarOpen(prev => !prev)}
    aria-label="Toggle sidebar"
    aria-expanded={sidebarOpen}
  >
    <img src={vervueMark} alt="VERVUE logo" />
    <span>VERVUE</span>
  </button>

  <p className="resume-sidebar-label">WORKSPACE</p>

  <nav className="resume-nav">
    <Link to="/dashboard">
      ▦ <span>Dashboard</span>
    </Link>

    <Link to="/resume-analyzer" className="resume-active">
      ▤ <span>Resume Analyzer</span>
    </Link>

    <Link to="/skill-assessment">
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

      <main className="resume-main">
        <header className="resume-header">
          <div>
            <span>YOUR CAREER TOOLS</span>
            <h1>Resume Analyzer</h1>
            <p>Make your resume stronger. Make your next opportunity count.</p>
          </div>
          <Link to="/dashboard" className="resume-back">← Dashboard</Link>
        </header>

        <section className="resume-intro">
          <div>
            <span className="resume-tag">BUILD A STRONGER RESUME</span>
            <h2>Your Resume Deserves<br />to Stand Out.</h2>
            <p>Upload your resume and discover how well it represents your skills, experience and career potential.</p>
          </div>
          <div className="resume-decoration">📄</div>
        </section>

        <section className="resume-upload-section">
          <div className="resume-section-heading">
            <h2>Upload Your Resume</h2>
            <p>Start with your latest resume to receive an analysis.</p>
          </div>

          <div className="resume-upload-box">
            <div className="upload-icon">↑</div>
            <h3>Upload your resume here</h3>
            <p>Choose a PDF or DOCX file from your device.</p>

            <label htmlFor="resume-file" className="resume-upload-button">
              Choose File
            </label>

            <input
              type="file"
              id="resume-file"
              accept=".pdf,.docx"
              onChange={handleFileChange}
              hidden
            />

            {selectedFile && (
              <div className="selected-resume">
                <span>📄</span>
                <div>
                  <strong>{selectedFile.name}</strong>
                  <small>File selected successfully</small>
                </div>
              </div>
            )}

            <small className="upload-note">Supported formats: PDF and DOCX</small>
            <button
  className="resume-upload-button"
  onClick={handleAnalyze}
  disabled={!selectedFile || loading}
>
  {loading ? 'Analyzing...' : 'Analyze My Resume →'}
</button>

{error && <p className="resume-error">{error}</p>}
          </div>
         
{analysis && (
  <div className="resume-result">

    <h2>Your Resume Analysis Report</h2>

    
<div className="resume-score">
  <span>Overall Resume Score</span>
  <h1>{analysis.score}<small>/100</small></h1>
</div>

<div className="analysis-result-card score-breakdown">
  <h3>Resume Score Breakdown</h3>

  {Object.entries(analysis.score_breakdown).map(([category, details]) => (
    <div className="score-item" key={category}>
      <div className="score-item-heading">
        <span>{category}</span>
        <strong>{details.score}/{details.maximum}</strong>
      </div>

      <div className="score-progress">
        <div
          className="score-progress-fill"
          style={{
            width: `${(details.score / details.maximum) * 100}%`
          }}
        ></div>
      </div>
    </div>
  ))}
</div>


        <div className="analysis-result-card">
      <h3>Contact Information Check</h3>

      <div className="contact-check-list">
        {Object.entries(analysis.contact_checks).map(([label, found]) => (
          <div className="contact-check-item" key={label}>
            <span>{label}</span>
            <strong className={found ? "check-found" : "check-missing"}>
              {found ? "✓ Found" : "✕ Not Found"}
            </strong>
          </div>
        ))}
      </div>
    </div>


    

    <div className="analysis-result-card">
      <h3>Sections Found</h3>
      <ul>
        {analysis.found_sections.map((section, index) => (
          <li key={index}>{section}</li>
        ))}
      </ul>
    </div>

    <div className="analysis-result-card">
  <h3>Areas to Improve</h3>

  {analysis.missing_core_sections.length > 0 && (
    <>
      <h5>Missing Important Sections</h5>
      <ul className="missing-sections-list">
        {analysis.missing_core_sections.map((section, index) => (
          <li key={index}>{section}</li>
        ))}
      </ul>
    </>
  )}

  {analysis.optional_sections_missing.length > 0 && (
    <div className="quality-detail optional-section-group">
      <h5>Optional Sections Not Found</h5>
      <ul className="optional-sections-list">
        {analysis.optional_sections_missing.map((section, index) => (
          <li key={index}>{section}</li>
        ))}
      </ul>
      <p className="optional-sections-text">
        These are optional and are not compulsory for freshers.
      </p>
    </div>
  )}

  <h5 className="suggestions-heading">Suggestions</h5>
  <ul className="suggestions-list">
    {analysis.suggestions.map((suggestion, index) => (
      <li key={index}>{suggestion}</li>
    ))}
  </ul>
</div>


    <div className="analysis-result-card">
      <h3>Strengths</h3>
      <ul>
        {analysis.strengths.map((strength, index) => (
          <li key={index}>{strength}</li>
        ))}
      </ul>
    </div>

    <details className="extracted-text-details">
      <summary>View Extracted Resume Text</summary>
      <pre>{extractedText}</pre>
    </details>

  </div>
)}

        </section>

        
    
        {!analysis && (
          <section className="resume-info-grid">

            <div className="resume-info-card">
              <span>📊</span>
              <h3>Resume Score</h3>
              <p>Understand how effectively your resume presents your profile.</p>
            </div>

            <div className="resume-info-card">
              <span>💡</span>
              <h3>Improvement Suggestions</h3>
              <p>Discover areas where your resume can be improved.</p>
            </div>

            <div className="resume-info-card">
              <span>🎯</span>
              <h3>Skill Identification</h3>
              <p>Identify important skills mentioned in your resume.</p>
            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default ResumeAnalyzer;
