import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/landing-global.css';

// This landing page is adapted from the external landing project Home.jsx

const SERVICES = [
  { icon: 'heart-pulse-fill', title: 'Cardiology', desc: 'Advanced cardiac care with cutting-edge diagnostic and treatment technologies for all heart conditions.', color: '#e74c3c' },
  { icon: 'brain', title: 'Neurology', desc: 'Comprehensive neurological diagnosis and treatment by world-renowned specialists.', color: '#9b59b6' },
  { icon: 'person-arms-up', title: 'Orthopedics', desc: 'Expert bone, joint, and muscle care including minimally invasive surgery and rehabilitation.', color: '#e67e22' },
  { icon: 'bandaid-fill', title: 'Emergency Care', desc: '24/7 emergency services with rapid response teams and state-of-the-art trauma bays.', color: '#e74c3c' },
  { icon: 'flower1', title: 'Oncology', desc: 'Compassionate cancer care with the latest immunotherapy and precision medicine protocols.', color: '#1abc9c' },
  { icon: 'emoji-smile-fill', title: 'Pediatrics', desc: 'Dedicated child-friendly care from newborns to adolescents in a warm, welcoming environment.', color: '#3498db' },
];

const DOCTORS = [
  { name: 'Dr. Sarah Chen', title: 'Chief of Cardiology', specialty: 'Cardiology', exp: '18 yrs', rating: '4.9', initials: 'SC', color: '#e74c3c' },
  { name: 'Dr. James Okafor', title: 'Head of Neuroscience', specialty: 'Neurology', exp: '22 yrs', rating: '4.8', initials: 'JO', color: '#9b59b6' },
  { name: 'Dr. Priya Sharma', title: 'Senior Oncologist', specialty: 'Oncology', exp: '15 yrs', rating: '4.9', initials: 'PS', color: '#1abc9c' },
  { name: 'Dr. Michael Torres', title: 'Orthopedic Surgeon', specialty: 'Orthopedics', exp: '12 yrs', rating: '4.7', initials: 'MT', color: '#e67e22' },
];

const STATS = [
  { icon: 'person-fill', number: '50,000', suffix: '+', label: 'Patients Treated' },
  { icon: 'people-fill', number: '200', suffix: '+', label: 'Specialist Doctors' },
  { icon: 'building-fill-cross', number: '120', suffix: '', label: 'Hospital Rooms' },
  { icon: 'award-fill', number: '25', suffix: ' yrs', label: 'Years of Excellence' },
];

function useCountUp(target, duration = 2000, started = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    const num = parseInt(target.replace(/,/g, ''));
    const step = num / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= num) { setCount(num); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [started]);
  return count.toLocaleString();
}

function StatCard({ stat, started }) {
  const num = useCountUp(stat.number, 2000, started);
  return (
    <div className="stat-card">
      <div className="stat-icon"><i className={`bi bi-${stat.icon}`}></i></div>
      <div className="stat-number">{num}<span>{stat.suffix}</span></div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

function HeroIllustration() {
  return (
    <div className="hero-visual" data-aos="fade-left" data-aos-delay="200">
      <div className="hero-image-card">
        <div style={{ width: '100%', height: '380px', borderRadius: '16px', background: 'linear-gradient(135deg, rgba(20,184,166,0.15), rgba(10,126,164,0.25))', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
          <svg viewBox="0 0 400 380" xmlns="http://www.w3.org/2000/svg" style={{ width: '80%', height: '80%' }}>
            <rect x="80" y="120" width="240" height="220" rx="8" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
            <rect x="178" y="50" width="44" height="120" rx="6" fill="rgba(20,184,166,0.8)"/>
            <rect x="138" y="80" width="124" height="44" rx="6" fill="rgba(20,184,166,0.8)"/>
            {[140,200,260].map(x => [160,210,260].map(y => (
              <rect key={`${x}-${y}`} x={x} y={y} width="30" height="28" rx="4" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
            )))}
            <rect x="180" y="282" width="40" height="58" rx="4" fill="rgba(20,184,166,0.6)" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
            <rect x="40" y="338" width="320" height="4" rx="2" fill="rgba(255,255,255,0.15)"/>
            <circle cx="340" cy="100" r="40" fill="none" stroke="rgba(20,184,166,0.25)" strokeWidth="1.5"/>
            <circle cx="340" cy="100" r="55" fill="none" stroke="rgba(20,184,166,0.12)" strokeWidth="1"/>
            <circle cx="60" cy="200" r="30" fill="none" stroke="rgba(10,126,164,0.2)" strokeWidth="1.5"/>
            <polyline points="50,355 80,355 95,330 110,370 125,340 140,355 160,355" fill="none" stroke="#5eead4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

          <div style={{ position: 'absolute', top: 20, right: 20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(20,184,166,0.12)', filter: 'blur(20px)' }}></div>
          <div style={{ position: 'absolute', bottom: 30, left: 20, width: 60, height: 60, borderRadius: '50%', background: 'rgba(10,126,164,0.12)', filter: 'blur(15px)' }}></div>
        </div>

        <div className="hero-floating-card card-availability">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span className="availability-dot"></span>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-dark)' }}>Doctors Available</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>24/7 Emergency Response</div>
        </div>

        <div className="hero-floating-card card-patients">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'linear-gradient(135deg, var(--primary), var(--teal))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1rem' }}>
              <i className="bi bi-person-heart"></i>
            </div>
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1, color: 'var(--text-dark)' }}>50K+</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>Happy Patients</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  const statsRef = useRef(null);
  const [statsStarted, setStatsStarted] = useState(false);

  useEffect(() => {
    document.body.classList.add('landing-body');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setStatsStarted(true); observer.disconnect(); }
    }, { threshold: 0.3 });
    if (statsRef.current) observer.observe(statsRef.current);
    return () => {
      observer.disconnect();
      document.body.classList.remove('landing-body');
    };
  }, []);

  return (
    <>
      <section className="hero-section">
        <div className="hero-bg-pattern"></div>
        <div className="hero-grid-overlay"></div>
        <div className="container position-relative" style={{ zIndex: 1, paddingTop: '6rem', paddingBottom: '4rem' }}>
          <div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <div className="hero-badge">
                <span className="dot"></span>
                World-Class Healthcare Facility
              </div>
              <h1 className="hero-title" data-aos="fade-up" data-aos-delay="100">
                Your Health,
                <span className="highlight">Our Sacred Mission</span>
              </h1>
              <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="200">
                Experience personalized, evidence-based medicine delivered by 200+ specialist 
                physicians in our state-of-the-art facility. Because every life is extraordinary.
              </p>
              <div className="d-flex gap-3 flex-wrap" data-aos="fade-up" data-aos-delay="300">
                <Link to="/contact" className="btn-hero-primary">
                  <i className="bi bi-calendar-heart-fill"></i> Book Appointment
                </Link>
                <Link to="/services" className="btn-hero-secondary">
                  <i className="bi bi-play-circle"></i> Our Services
                </Link>
              </div>
              <div className="hero-stats" data-aos="fade-up" data-aos-delay="400">
                {[
                  { num: '50K+', lbl: 'Patients Served' },
                  { num: '200+', lbl: 'Specialists' },
                  { num: '99%', lbl: 'Satisfaction' },
                  { num: '24/7', lbl: 'Emergency' },
                ].map(s => (
                  <div key={s.lbl} className="hero-stat-item">
                    <div className="number">{s.num}</div>
                    <div className="label">{s.lbl}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-6">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-5" data-aos="fade-right">
              <div className="about-image-wrap">
                <div className="about-img-bg">
                  <svg viewBox="0 0 320 320" style={{ width: '75%' }}>
                    <circle cx="160" cy="160" r="120" fill="rgba(10,126,164,0.08)" stroke="rgba(10,126,164,0.15)" strokeWidth="1.5"/>
                    <circle cx="160" cy="160" r="90" fill="rgba(20,184,166,0.08)" stroke="rgba(20,184,166,0.2)" strokeWidth="1.5"/>
                    <circle cx="160" cy="160" r="60" fill="rgba(10,126,164,0.1)"/>
                    <circle cx="160" cy="130" r="28" fill="rgba(10,126,164,0.6)"/>
                    <rect x="130" y="168" width="60" height="50" rx="10" fill="rgba(10,126,164,0.5)"/>
                  </svg>
                </div>
                <div className="about-accent-card">
                  <div className="number">25+</div>
                  <div className="desc">Years of Excellence</div>
                </div>
              </div>
            </div>
            <div className="col-lg-7" data-aos="fade-left" data-aos-delay="100">
              <div className="ps-lg-4">
                <span className="section-label">About MediCare Plus</span>
                <h2 className="section-title">
                  Pioneering Healthcare<br />Since 1999
                </h2>
                <p style={{ color: 'var(--text-mid)', marginBottom: '1.5rem', lineHeight: 1.8 }}>
                  MediCare Plus is a leading private hospital dedicated to providing exceptional healthcare 
                  to every patient who walks through our doors. With over 25 years of clinical excellence, 
                  we combine advanced medical technology with a deeply human approach to healing.
                </p>
                <div className="d-flex gap-3 mt-4 flex-wrap">
                  <Link to="/about" className="btn btn-primary rounded-pill px-4" style={{ background: 'var(--primary)', border: 'none', fontWeight: 600 }}>
                    Learn More <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label">What We Offer</span>
            <h2 className="section-title">Comprehensive Medical Services</h2>
            <p className="section-subtitle">
              From preventive screenings to complex surgeries, we provide the full spectrum of medical care 
              under one roof, delivered by the finest specialists.
            </p>
          </div>
          <div className="row g-4">
            {SERVICES.map((s, i) => (
              <div key={s.title} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={i * 80}>
                <div className="service-card">
                  <div className="service-icon" style={{ background: `${s.color}18`, color: s.color }}>
                    <i className={`bi bi-${s.icon}`}></i>
                  </div>
                  <h5 style={{ marginBottom: '0.6rem', fontSize: '1.1rem' }}>{s.title}</h5>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-mid)', marginBottom: '1rem' }}>{s.desc}</p>
                  <Link to="/services" className="service-link">
                    Learn more <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="doctors-section" id="doctors">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label">Our Team</span>
            <h2 className="section-title">Meet Our Distinguished Physicians</h2>
            <p className="section-subtitle">
              Our team of internationally trained specialists brings decades of expertise, 
              cutting-edge research, and genuine compassion to every patient encounter.
            </p>
          </div>
          <div className="row g-4">
            {DOCTORS.map((doc, i) => (
              <div key={doc.name} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={i * 80}>
                <div className="doctor-card">
                  <div className="doctor-img-wrap">
                    <div className="doctor-avatar" style={{ background: `linear-gradient(135deg, ${doc.color}, ${doc.color}cc)` }}>
                      {doc.initials}
                    </div>
                    <div className="doctor-specialty-badge">{doc.specialty}</div>
                  </div>
                  <div className="doctor-info">
                    <h5>{doc.name}</h5>
                    <p className="title">{doc.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-section" ref={statsRef}>
        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label" style={{ background: 'rgba(20,184,166,0.15)', color: '#5eead4' }}>By The Numbers</span>
            <h2 className="section-title" style={{ color: 'white' }}>Our Impact in Numbers</h2>
          </div>
          <div className="row g-4">
            {STATS.map((stat, i) => (
              <div key={stat.label} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={i * 80}>
                <StatCard stat={stat} started={statsStarted} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '6rem 0', background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label">Why MediCare Plus</span>
            <h2 className="section-title">Healthcare Excellence Redefined</h2>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div data-aos="fade-up">
                <span className="section-label" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>
                  Ready to transform
                </span>
                <h2 className="section-title" style={{ color: 'white' }}>Get Started with MediCare Plus</h2>
                <div style={{ marginTop: '1.5rem' }}>
                  <Link to="/register" className="btn-hero-primary">Get Started</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="container text-center">
          <p style={{ color: 'var(--text-light)', margin: '1.5rem 0 3rem' }}>&copy; 2024 MediCare Plus — All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
