
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import vervueMark from '../assets/vervue-mark.png';
import './MyProfile.css';

const API_URL = 'https://vervue.onrender.com';

function MyProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('vervueToken');

      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await fetch(`${API_URL}/me`, {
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
          throw new Error(data.error || 'Unable to load profile.');
        }

        const profileData = data.user || data;

        setUser(profileData);
        localStorage.setItem('vervueUser', JSON.stringify(profileData));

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

    fetchProfile();
  }, [navigate]);

  const candidateName = user?.name || 'Candidate';

  return (
    <div className="my-profile-page">

      <header className="my-profile-header">
        <Link to="/dashboard" className="my-profile-brand">
          <img src={vervueMark} alt="VERVUE" />
          <span>VERVUE</span>
        </Link>

        <Link to="/dashboard" className="my-profile-back">
          ← Back to Dashboard
        </Link>
      </header>

      <main className="my-profile-main">

        <section className="my-profile-heading">
          <span>YOUR CAREER WORKSPACE</span>
          <h1>My Profile</h1>
          <p>
            View your account information and manage your career identity.
          </p>
        </section>

        {loading && (
          <p className="profile-message">Loading your profile...</p>
        )}

        {error && (
          <p className="profile-error">{error}</p>
        )}

        {!loading && user && (
          <>
            <section className="profile-identity-card">
              <div className="profile-large-avatar">
                {candidateName.charAt(0).toUpperCase()}
              </div>

              <div>
                <span className="profile-account-label">VERVUE CANDIDATE</span>
                <h2>{candidateName}</h2>
                <p>{user.email}</p>
              </div>
            </section>

            <section className="profile-details-section">
              <h2>Personal Information</h2>
              <p>Your registered account details.</p>

              <div className="profile-details-grid">

                <div className="profile-detail-item">
                  <span>Full Name</span>
                  <strong>{user.name || 'Not available'}</strong>
                </div>

                <div className="profile-detail-item">
                  <span>Email Address</span>
                  <strong>{user.email || 'Not available'}</strong>
                </div>

                <div className="profile-detail-item">
                  <span>Account ID</span>
                  <strong>{user.id ?? 'Not available'}</strong>
                </div>

                <div className="profile-detail-item">
                  <span>Account Created</span>
                  <strong>
                    {user.created_at
                      ? new Date(user.created_at).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })
                      : 'Not available'}
                  </strong>
                </div>

              </div>
            </section>

            <section className="profile-note">
              <span>✦</span>
              <div>
                <strong>Your career journey starts here.</strong>
                <p>
                  Your resume analyses, skill assessments and mock interview
                  results are saved to your VERVUE account.
                </p>
              </div>
            </section>
          </>
        )}

      </main>
    </div>
  );
}

export default MyProfile;
