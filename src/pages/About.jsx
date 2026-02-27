import React from 'react';
import '../styles/About.css';
import { HeartHandshake, Users, Stethoscope, Calendar } from 'lucide-react';

export default function About() {
  return (
    <div className="about-page">
      <header className="about-hero">
        <div className="hero-content">
          <h1>Evercare General & Specialty Hospital</h1>
          <p className="tagline">Compassionate care, advanced medicine — close to home.</p>
          <p className="lead">
            Evercare brings together multidisciplinary specialists, modern facilities, and
            patient-centered services to provide comprehensive healthcare for families.
          </p>
        </div>
      </header>

      <section className="about-values">
        <div className="value">
          <HeartHandshake size={48} />
          <h3>Compassion</h3>
          <p>We put patients first, treating each person with dignity and empathy.</p>
        </div>
        <div className="value">
          <Stethoscope size={48} />
          <h3>Excellence</h3>
          <p>Clinical excellence powered by continuous learning and innovation.</p>
        </div>
        <div className="value">
          <Users size={48} />
          <h3>Community</h3>
          <p>Serving our community with outreach, education, and preventive care.</p>
        </div>
        <div className="value">
          <Calendar size={48} />
          <h3>Accessibility</h3>
          <p>Timely access to care, streamlined appointments, and clear communication.</p>
        </div>
      </section>

      <section className="about-story">
        <div className="story-card">
          <h2>Our Story</h2>
          <p>
            Founded with a vision to create a warm and technologically-advanced hospital,
            Evercare combines compassionate care with cutting-edge diagnostics and treatment. Our
            teams collaborate across specialties to deliver individualized care plans for every
            patient.
          </p>
        </div>

        <div className="mission-card">
          <h2>Our Mission</h2>
          <p>
            To provide accessible, high-quality healthcare that improves the lives of our
            patients and strengthens the wellbeing of the communities we serve.
          </p>
        </div>
      </section>

      <section className="about-cta">
        <h3>Become a part of our care network</h3>
        <p>Book an appointment, volunteer, or learn about career opportunities with Evercare.</p>
        <div className="cta-buttons">
          <a href="/appointments" className="btn primary">Book Appointment</a>
          <a href="/contact" className="btn secondary">Contact Us</a>
        </div>
      </section>
    </div>
  );
}
