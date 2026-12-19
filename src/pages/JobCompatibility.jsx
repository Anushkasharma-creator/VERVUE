import React, { useEffect,useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './JobCompatibility.css';

const API_URL = 'https://vervue.onrender.com';


function getJobText(job) {
  return [
    job.title,
    job.location,
    job.job_type,
    job.employment_type,
    job.employmentType,
    job.work_mode,
    job.workMode,
    job.workplace_type,
    job.remote_type,
    job.experience,
    job.experience_level,
    job.description
  ]
    .filter(Boolean)
    .join(' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .toLowerCase()
    .replace(/[–—]/g, '-');
}

function getSalaryValue(job) {
  const salary = String(job.salary || '').replace(/,/g, '');
  const numbers = salary.match(/\d+(?:\.\d+)?/g);

  if (!numbers?.length) return 0;

  let value = Number(numbers[0]);

  if (/lpa|lac|lakh/i.test(salary)) value *= 100000;
  else if (/\bk\b/i.test(salary)) value *= 1000;

  return value;
}



function matchesWorkMode(job, mode) {
  if (mode === 'All') return true;

  const text = [
    job.work_mode,
    job.workMode,
    job.workplace_type,
    job.remote_type,
    job.location,
    job.description
  ].filter(Boolean).join(' ').toLowerCase();

  if (mode === 'Remote') {
    return /\b(remote|work from home|wfh|anywhere)\b/.test(text) || !text;
  }

  if (mode === 'Hybrid') {
    return /\bhybrid\b/.test(text) || !text;
  }

  if (mode === 'On-site') {
    return /\b(on[- ]site|onsite|work from office|office based)\b/.test(text) || !text;
  }

  return true;
}

function matchesExperience(job, experience) {
  if (experience === 'All') return true;

  const text = getJobText(job);

  if (experience === 'Fresher') {
    return /\b(fresher|freshers|entry[- ]level|graduate trainee|no experience|zero experience|0 years?)\b/.test(text) || !text;
  }

  const ranges = [
    ...text.matchAll(
      /\b(\d+)\s*(?:-|to)\s*(\d+)\s*(?:years?|yrs?)\b/g
    )
  ].map(match => ({
    min: Number(match[1]),
    max: Number(match[2])
  }));

  const minimums = [
    ...text.matchAll(/\b(\d+)\s*\+\s*(?:years?|yrs?)\b/g)
  ].map(match => Number(match[1]));

  const singleYears = [
    ...text.matchAll(/\b(\d+)\s*(?:years?|yrs?)\b/g)
  ].map(match => Number(match[1]));

  const detected = [
    ...ranges,
    ...minimums.map(min => ({ min, max: Infinity })),
    ...singleYears.map(years => ({ min: years, max: years }))
  ];

  if (detected.length === 0) return true;

  if (experience === '1–3 years') {
    return detected.some(item => item.max >= 1 && item.min <= 3);
  }

  if (experience === '3–5 years') {
    return detected.some(item => item.max >= 3 && item.min <= 5);
  }

  if (experience === '5+ years') {
    return detected.some(item => item.max >= 5);
  }

  return true;
}

function matchesJobType(job, type) {
  if (type === 'All') return true;

  const text = [
    job.job_type,
    job.employment_type,
    job.employmentType,
    job.description
  ].filter(Boolean).join(' ').toLowerCase();

  if (!text.trim()) return true;

  if (type === 'Full-time') {
    return /\b(full[- ]time|permanent)\b/.test(text);
  }

  if (type === 'Internship') {
    return /\b(internship|intern|trainee)\b/.test(text);
  }

  if (type === 'Part-time') {
    return /\b(part[- ]time)\b/.test(text);
  }

  if (type === 'Contract') {
    return /\b(contract|contractual|temporary|fixed[- ]term)\b/.test(text);
  }

  return true;
}




function getPostedDate(job) {
  const value = String(
    job.posted || job.posted_at || job.created_at || ''
  ).toLowerCase().trim();

  if (!value) return 0;

  const now = Date.now();

  if (value.includes('today') || value.includes('just now')) {
    return now;
  }

  if (value.includes('yesterday')) {
    return now - 86400000;
  }

  const relative = value.match(/(\d+)\s*(minute|hour|day|week|month)s?\s*ago/);

  if (relative) {
    const amount = Number(relative[1]);
    const unit = relative[2];

    const multipliers = {
      minute: 60000,
      hour: 3600000,
      day: 86400000,
      week: 604800000,
      month: 2592000000
    };

    return now - amount * multipliers[unit];
  }

  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}






function JobCard({ job, explore = false }) {
  return (
    <article className="job-listing-card">
      <div className="job-listing-top">
        <div className="job-company-info">
          {job.logo ? (
            <img
              src={job.logo}
              alt=""
              className="job-company-logo"
            />
          ) : (
            <div className="job-company-placeholder">
              {job.company?.charAt(0)?.toUpperCase() || 'J'}
            </div>
          )}

          <div>
            <h3>{job.title}</h3>
            <p>{job.company}</p>
          </div>
        </div>

        {!explore && job.match_percentage !== null && (
          <div className="job-listing-match">
            <strong>{job.match_percentage}%</strong>
            <span>Skill Match</span>
          </div>
        )}
      </div>

      <div className="job-listing-meta">
        <span>⌖ {job.location}</span>
        {job.job_type && <span>{job.job_type}</span>}
        {job.salary && <span>{job.salary}</span>}
      </div>

      {job.posted && (
        <p className="job-posted">Updated: {job.posted}</p>
      )}

      {job.matched_skills?.length > 0 && (
        <div className="job-card-skills">
          <strong>Matching skills</strong>
          <div className="job-skills">
            {job.matched_skills.map(skill => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      )}

      {job.missing_skills?.length > 0 && (
        <p className="job-missing-skills">
          Skills to develop: {job.missing_skills.join(', ')}
        </p>
      )}

      {explore && (
        <p className="job-explore-note">
          {job.match_percentage === null
            ? 'Not enough skill information to calculate a match.'
            : `${job.match_percentage}% skill compatibility — below the recommendation threshold.`}
        </p>
      )}

      <div className="job-listing-footer">
        <span className="job-source">Source: {job.source}</span>

        {job.url && (
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="job-apply-btn"
          >
            View & Apply ↗
          </a>
        )}
      </div>
    </article>
  );
}


function JobCompatibility() {
  const [data, setData] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [jobLoading, setJobLoading] = useState(false);
  const [error, setError] = useState('');
  const [jobError, setJobError] = useState('');
  const [expandedRole, setExpandedRole] = useState(null);
  const [query, setQuery] = useState('software developer');
  const [location, setLocation] = useState('India');
  const [providers, setProviders] = useState({});
  const [jobNotice, setJobNotice] = useState('');
  const [exploreJobs, setExploreJobs] = useState([]);
  const [showExploreJobs, setShowExploreJobs] = useState(false);
  const [sortBy, setSortBy] = useState('match');
  const [workMode, setWorkMode] = useState('All');
  const [experience, setExperience] = useState('All');
  const [jobType, setJobType] = useState('All');

const clearFilters = () => {
  setSortBy('match');
  setWorkMode('All');
  setExperience('All');
  setJobType('All');

  searchJobs(null, {
    jobType: 'All',
    workMode: 'All',
    experience: 'All'
  });
};

const filterAndSortJobs = (jobList) => {
  const filtered = jobList.filter(job =>
    matchesWorkMode(job, workMode) &&
    matchesExperience(job, experience) &&
    matchesJobType(job, jobType)
  );

  return [...filtered].sort((a, b) => {
    if (sortBy === 'match') {
      return (b.match_percentage ?? -1) - (a.match_percentage ?? -1);
    }

    if (sortBy === 'newest') {
      return getPostedDate(b) - getPostedDate(a);
    }

    if (sortBy === 'salary') {
      return getSalaryValue(b) - getSalaryValue(a);
    }

    return 0;
  });
};

const filteredJobs = useMemo(
  () => filterAndSortJobs(jobs),
  [jobs, sortBy, workMode, experience, jobType]
);

const filteredExploreJobs = useMemo(
  () => filterAndSortJobs(exploreJobs),
  [exploreJobs, sortBy, workMode, experience, jobType]
);
  

  const token = localStorage.getItem('vervueToken');

  useEffect(() => {
    if (!token) {
      setError('Please log in to view your job compatibility.');
      setLoading(false);
      return;
    }

    fetch(`${API_URL}/job-compatibility`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(async response => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        return result;
      })
      .then(result => setData(result))
      .catch(err => setError(err.message || 'Unable to load your profile.'))
      .finally(() => setLoading(false));
  }, [token]);


const searchJobs = async (event, filters = null) => {
  if (event) event.preventDefault();

  const selected = filters || {
    jobType,
    workMode,
    experience
  };

  setJobLoading(true);
  setJobError('');
  setJobNotice('');
  setJobs([]);
  setExploreJobs([]);
  setShowExploreJobs(false);

  try {
    const params = new URLSearchParams({
      q: query.trim() || 'software developer',
      location: location.trim() || 'India',
      job_type: selected.jobType,
      work_mode: selected.workMode,
      experience: selected.experience
    });

    const response = await fetch(
      `${API_URL}/job-listings?${params}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Unable to fetch jobs.');
    }

    setJobs(result.jobs || []);
    setExploreJobs(result.explore_jobs || []);
    setProviders(result.providers || {});

    setJobNotice(
      result.total_jobs
        ? `${result.total_jobs} job opportunities found.`
        : 'No matching jobs found. Try another keyword.'
    );

  } catch (err) {
    setJobError(err.message || 'Unable to retrieve job listings.');
  } finally {
    setJobLoading(false);
  }
};


  useEffect(() => {
    if (data?.has_resume) {
      searchJobs();
    }
  }, [data]);

  if (loading) {
    return (
      <main className="job-page">
        <p>Analyzing your career profile...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="job-page">
        <h2>Unable to load Job Compatibility</h2>
        <p>{error}</p>
        <Link to="/dashboard">Back to Dashboard</Link>
      </main>
    );
  }

  if (!data?.has_resume) {
    return (
      <main className="job-page">
        <h1>Job Compatibility</h1>
        <p>Complete your Resume Analyzer to discover suitable career roles.</p>
        <Link to="/resume-analyzer" className="job-primary-btn">
          Analyze My Resume
        </Link>
      </main>
    );
  }

  return (
    <main className="job-page">
      <header className="job-header">
        <div>
          <Link to="/dashboard" className="job-back">← Dashboard</Link>
          <p className="job-eyebrow">YOUR CAREER ECOSYSTEM</p>
          <h1>Job Discovery Portal</h1>
          <p>Find opportunities that match your skills and career goals.</p>
        </div>
      </header>

      <section className="job-profile-card">
        <div>
          <span className="job-muted">YOUR PROFILE</span>
          <h2>{data.candidate.name}</h2>
          <p>
            Resume Score: <strong>{data.candidate.resume_score}/100</strong>
          </p>
        </div>

        <div className="job-skill-count">
          <strong>{data.candidate.skills.length}</strong>
          <span>Identified Skills</span>
        </div>
      </section>

      <section className="job-section">
        <h2>Your Technical Skills</h2>
        <div className="job-skills">
          {data.candidate.skills.map(skill => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      {/* LIVE JOB DISCOVERY */}

      <section className="job-section">
        <div className="job-listing-heading">
          <div>
            <p className="job-eyebrow">EXPLORE OPPORTUNITIES</p>
            <h2>Find Your Next Opportunity</h2>
            <p className="job-section-description">
              Search real job listings from multiple job sources.
            </p>
          </div>

          <span className="job-live-label">LIVE JOB FEED</span>
        </div>


        <div className="job-filter-panel">
  <div className="job-filter-heading">
    <div>
      <h3>Filter & Sort Jobs</h3>
      <p>Refine opportunities based on your preferences.</p>
    </div>

    <button
      type="button"
      className="job-clear-filters"
      onClick={clearFilters}
    >
      Clear Filters ↺
    </button>
  </div>

        <form className="job-search-form" onSubmit={searchJobs}>
          <div className="job-search-field">
            <label htmlFor="job-query">Job title or keyword</label>
            <input
              id="job-query"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="e.g. Python Developer"
            />
          </div>

          <div className="job-search-field">
            <label htmlFor="job-location">Location</label>
            <input
              id="job-location"
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="e.g. Mumbai"
            />
          </div>

          <button type="submit" disabled={jobLoading}>
            {jobLoading ? 'Searching...' : 'Search Jobs'}
          </button>
        </form>

        <div className="job-provider-list">
          {Object.entries(providers).map(([name, status]) => (
            <span
              key={name}
              className={status.available ? 'provider-active' : 'provider-inactive'}
            >
              {status.available ? '●' : '○'} {name}
            </span>
          ))}
        </div>

        {jobError && <p className="job-error">{jobError}</p>}
        {jobNotice && <p className="job-results-count">{jobNotice}</p>}
        

  <div className="job-filter-grid">
    <div className="job-filter-field">
      <label htmlFor="job-sort">Sort by</label>
      <select
        id="job-sort"
        value={sortBy}
        onChange={e => setSortBy(e.target.value)}
      >
        <option value="match">Best Match</option>
        <option value="newest">Newest First</option>
        <option value="salary">Salary: High to Low</option>
      </select>
    </div>

    <div className="job-filter-field">
      <label htmlFor="job-work-mode">Work Mode</label>
      <select
        id="job-work-mode"
        value={workMode}
        onChange={e => setWorkMode(e.target.value)}
      >
        <option value="All">All Work Modes</option>
        <option value="Remote">Remote</option>
        <option value="Hybrid">Hybrid</option>
        <option value="On-site">On-site</option>
      </select>
    </div>

    <div className="job-filter-field">
      <label htmlFor="job-experience">Experience</label>
      <select
        id="job-experience"
        value={experience}
        onChange={e => setExperience(e.target.value)}
      >
        <option value="All">All Experience Levels</option>
        <option value="Fresher">Fresher</option>
        <option value="1–3 years">1–3 Years</option>
        <option value="3–5 years">3–5 Years</option>
        <option value="5+ years">5+ Years</option>
      </select>
    </div>

    <div className="job-filter-field">
      <label htmlFor="job-type">Job Type</label>
      <select
        id="job-type"
        value={jobType}
        onChange={e => setJobType(e.target.value)}
      >
        <option value="All">All Job Types</option>
        <option value="Full-time">Full-time</option>
        <option value="Internship">Internship</option>
        <option value="Part-time">Part-time</option>
        <option value="Contract">Contract</option>
      </select>
    </div>
  </div>
</div>

       

{jobLoading ? (
  <div className="job-empty-state">
    <p>Searching for relevant opportunities...</p>
  </div>
) : (
  <>
    <div className="job-results-heading">
      <h3>Recommended Jobs</h3>
      <span>
        {filteredJobs.length} of {jobs.length} relevant opportunities
      </span>
    </div>

    {filteredJobs.length > 0 ? (
      <div className="job-listing-grid">
        {filteredJobs.map((job, index) => (
          <JobCard
            key={`${job.source}-${job.url}-${index}`}
            job={job}
          />
        ))}
      </div>
    ) : (
      <div className="job-empty-state">
        <h3>No jobs match these filters</h3>
        <p>
          Try changing your filters or clearing them to see more opportunities.
        </p>
        <button
          type="button"
          className="job-details-btn"
          onClick={clearFilters}
        >
          Clear All Filters
        </button>
      </div>
    )}

    {filteredExploreJobs.length > 0 && (
      <section className="job-explore-section">
        <div className="job-results-heading">
          <div>
            <h3>Explore More Opportunities</h3>
            <p>
              Other listings with lower or insufficient skill compatibility.
              These are not personalized recommendations.
            </p>
          </div>

          <button
            type="button"
            className="job-details-btn"
            aria-expanded={showExploreJobs}
            onClick={() => setShowExploreJobs(previous => !previous)}
          >
            {showExploreJobs
              ? 'Hide Opportunities ↑'
              : `Explore ${filteredExploreJobs.length} More Jobs ↓`}
          </button>
        </div>

        {showExploreJobs && (
          <div className="job-listing-grid">
            {filteredExploreJobs.map((job, index) => (
              <JobCard
                key={`explore-${job.source}-${job.url}-${index}`}
                job={job}
                explore
              />
            ))}
          </div>
        )}
      </section>
    )}

    {jobs.length === 0 && exploreJobs.length === 0 && (
      <div className="job-empty-state">
        <h3>No job listings available</h3>
        <p>Try another keyword or location.</p>
      </div>
    )}
  </>
)}

{jobs.length === 0 && exploreJobs.length === 0 && !jobLoading && (
  <div className="job-empty-state">
    <h3>No job listings available</h3>
    <p>Try another keyword or location.</p>
  </div>
)}
          

        <p className="job-disclaimer">
          {data.disclaimer}
          {' '}
          Listings are supplied by external job platforms. Always
          verify the details on the original application page.
        </p>
      </section>

      {/* EXISTING ROLE RECOMMENDATIONS */}

      <section className="job-section">
        <h2>Recommended Career Roles</h2>
        <p className="job-section-description">
          Your estimated compatibility based on your saved VERVUE results.
        </p>

        <div className="job-role-list">
          {data.role_matches.map((role, index) => (
            <article className="job-role-card" key={role.role}>
              <div className="job-role-top">
                <div>
                  <span className="job-rank">
                    ROLE {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{role.role}</h3>
                </div>

                <div className="job-match">
                  <strong>{role.match_percentage}%</strong>
                  <span>Match</span>
                </div>
              </div>

              <div className="job-progress-track">
                <div
                  className="job-progress-fill"
                  style={{ width: `${role.match_percentage}%` }}
                />
              </div>

              <div className="job-role-stats">
                <span>✓ {role.matched_skills.length} matched skills</span>
                <span>＋ {role.missing_skills.length} skills to develop</span>
              </div>

              <button
                type="button"
                className="job-details-btn"
                aria-expanded={expandedRole === role.role}
                onClick={() => setExpandedRole(
                  expandedRole === role.role ? null : role.role
                )}
              >
                {expandedRole === role.role
                  ? 'Hide Details ↑'
                  : 'View Details ↓'}
              </button>

              {expandedRole === role.role && (
                <div className="job-role-details">
                  <div>
                    <h4>Matched Skills</h4>
                    {role.matched_skills.length ? (
                      <ul>
                        {role.matched_skills.map(skill => (
                          <li key={skill}>✓ {skill}</li>
                        ))}
                      </ul>
                    ) : <p>No matching skills identified yet.</p>}
                  </div>

                  <div>
                    <h4>Skills to Develop</h4>
                    {role.missing_skills.length ? (
                      <ul>
                        {role.missing_skills.map(skill => (
                          <li key={skill}>＋ {skill}</li>
                        ))}
                      </ul>
                    ) : <p>All listed skills were found in your resume.</p>}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* EXISTING LEARNING ROADMAP */}

      <section className="job-section">
        <h2>Your Learning Roadmap</h2>

        <div className="job-roadmap">
          <div>
            <span>01</span>
            <section>
              <h3>Build Missing Skills</h3>
              <p>
                Focus on the skills listed under Skills to Develop
                for your preferred role.
              </p>
            </section>
          </div>

          <div>
            <span>02</span>
            <section>
              <h3>Test Your Knowledge</h3>
              <p>
                Complete relevant Skill Assessments to measure your understanding.
              </p>
              <Link to="/skill-assessment">Start Skill Assessment →</Link>
            </section>
          </div>

          <div>
            <span>03</span>
            <section>
              <h3>Improve Interview Readiness</h3>
              <p>
                Practice role-based questions and review your interview feedback.
              </p>
              <Link to="/ai-interview">Practice Interview →</Link>
            </section>
          </div>
        </div>
      </section>

    </main>
  );
}

export default JobCompatibility;
