import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Landing.module.css';

const TRUST_LOGOS = [
  { name: 'Amazon', letter: 'A', color: '#FF9900' },
  { name: 'Airbnb', letter: 'Ai', color: '#FF5A5F' },
  { name: 'Slack', letter: 'S', color: '#4A154B' },
  { name: 'PayPal', letter: 'P', color: '#003087' },
  { name: 'Google', letter: 'G', color: '#4285F4' },
];

const STAT_CARDS = [
  { icon: '📬', label: 'Work Inquiry From', value: 'Wade Warren', sub: 'Just now' },
  { icon: '📄', label: 'Upload Your CV', value: 'It only takes a few seconds', sub: '' },
];

export function Landing() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className={styles.page}>
      {/* Background blobs */}
      <div className={styles.blobBlue} />
      <div className={styles.blobYellow} />
      <div className={styles.blobPurple} />

      {/* Hero */}
      <section className={styles.hero}>
        {/* Left column */}
        <div className={styles.heroLeft}>
          <h1 className={styles.headline}>
            Helping you<br />
            <span className={styles.accentText}>Land a Job</span> and<br />
            Live your Dreams.
          </h1>
          <p className={styles.subtext}>
            Explore new jobs and career opportunities with us.<br />
            Find the jobs aligning with your field of interest here.
          </p>

          <form className={styles.searchBar} onSubmit={handleSearch}>
            <span className={styles.searchIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Job title, keywords..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className={styles.searchBtn}>FIND JOB</button>
          </form>
        </div>

        {/* Right column — illustration */}
        <div className={styles.heroRight}>
          {/* Floating cards */}
          <div className={`${styles.floatCard} ${styles.floatCardTop}`}>
            <span className={styles.floatCardIcon}>✉️</span>
            <div>
              <p className={styles.floatCardTitle}>Work Inquiry From</p>
              <p className={styles.floatCardSub}>Wade Warren</p>
            </div>
          </div>

          {/* Central illustration */}
          <div className={styles.illustration}>
            <svg viewBox="0 0 240 320" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.illustrationSvg}>
              {/* Body */}
              <ellipse cx="120" cy="240" rx="55" ry="18" fill="rgba(37,99,235,0.12)" />
              {/* Legs */}
              <path d="M105 230 Q98 270 90 290" stroke="#1e293b" strokeWidth="12" strokeLinecap="round"/>
              <path d="M135 230 Q150 260 155 285" stroke="#1e2947" strokeWidth="12" strokeLinecap="round"/>
              {/* Shoes */}
              <ellipse cx="87" cy="292" rx="12" ry="7" fill="#334155" transform="rotate(-10 87 292)"/>
              <ellipse cx="158" cy="287" rx="12" ry="7" fill="#334155" transform="rotate(5 158 287)"/>
              {/* Torso */}
              <rect x="93" y="145" width="54" height="88" rx="20" fill="#2563eb"/>
              {/* Right arm raised */}
              <path d="M147 165 Q180 130 190 110" stroke="#fbbf24" strokeWidth="13" strokeLinecap="round"/>
              <circle cx="192" cy="107" r="10" fill="#fbbf24"/>
              {/* Left arm down */}
              <path d="M93 170 Q65 195 58 215" stroke="#fbbf24" strokeWidth="13" strokeLinecap="round"/>
              <circle cx="56" cy="217" r="10" fill="#fbbf24"/>
              {/* Neck */}
              <rect x="112" y="128" width="16" height="20" rx="8" fill="#fbbf24"/>
              {/* Head */}
              <circle cx="120" cy="108" r="32" fill="#fbbf24"/>
              {/* Hair */}
              <path d="M88 100 Q90 70 120 72 Q150 70 152 100 Q148 78 120 76 Q92 78 88 100Z" fill="#78350f"/>
              <path d="M152 95 Q165 80 155 65 Q160 82 155 98Z" fill="#78350f"/>
              {/* Ponytail */}
              <path d="M152 90 Q175 75 170 100 Q185 85 175 110" stroke="#78350f" strokeWidth="10" strokeLinecap="round" fill="none"/>
              {/* Eyes */}
              <ellipse cx="110" cy="108" rx="5" ry="6" fill="#1e293b"/>
              <ellipse cx="130" cy="108" rx="5" ry="6" fill="#1e293b"/>
              <circle cx="112" cy="106" r="1.5" fill="white"/>
              <circle cx="132" cy="106" r="1.5" fill="white"/>
              {/* Smile */}
              <path d="M112 120 Q120 127 128 120" stroke="#92400e" strokeWidth="2" strokeLinecap="round" fill="none"/>
            </svg>
          </div>

          <div className={`${styles.floatCard} ${styles.floatCardRight}`}>
            <span className={styles.floatCardIcon}>📥</span>
            <div>
              <p className={styles.floatCardTitle}>Upload Your CV</p>
              <p className={styles.floatCardSub}>It only takes a few seconds</p>
            </div>
          </div>

          <div className={`${styles.floatCard} ${styles.floatCardBottom}`}>
            <div className={styles.avatarStack}>
              {['#ef4444','#f97316','#22c55e','#3b82f6','#8b5cf6'].map((c, i) => (
                <span key={i} className={styles.avatar} style={{ background: c, zIndex: 5 - i }}>
                  {String.fromCharCode(65 + i)}
                </span>
              ))}
              <span className={styles.avatarPlus}>+</span>
            </div>
            <div>
              <p className={styles.floatCardTitle}>10K+ Candidates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className={styles.trustSection}>
        <p className={styles.trustLabel}>People Who trust us :</p>
        <div className={styles.trustLogos}>
          {TRUST_LOGOS.map(({ name, letter, color }) => (
            <div key={name} className={styles.trustLogo}>
              <span className={styles.trustLogoIcon} style={{ color }}>
                {letter}
              </span>
              <span className={styles.trustLogoName}>{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features section */}
      <section className={styles.features}>
        <div className={styles.featuresGrid}>
          <Link to="/dashboard" className={styles.featureCard}>
            <span className={styles.featureIcon}>🔍</span>
            <h3 className={styles.featureTitle}>Find Jobs</h3>
            <p className={styles.featureText}>Browse thousands of job listings matched to your skills and preferences.</p>
          </Link>
          <Link to="/saved" className={styles.featureCard}>
            <span className={styles.featureIcon}>🔖</span>
            <h3 className={styles.featureTitle}>Save & Track</h3>
            <p className={styles.featureText}>Save your favourite jobs and track application status in one place.</p>
          </Link>
          <Link to="/digest" className={styles.featureCard}>
            <span className={styles.featureIcon}>📧</span>
            <h3 className={styles.featureTitle}>Daily Digest</h3>
            <p className={styles.featureText}>Get precision-matched job alerts delivered to you every morning at 9AM.</p>
          </Link>
          <Link to="/settings" className={styles.featureCard}>
            <span className={styles.featureIcon}>⚙️</span>
            <h3 className={styles.featureTitle}>Preferences</h3>
            <p className={styles.featureText}>Set your skills, location, and salary range for perfectly tailored results.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
