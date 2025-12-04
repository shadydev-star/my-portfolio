import React from 'react';
import { FaCode, FaReact, FaMobile } from 'react-icons/fa';
import './../styles/App.css'
import '../App.css'

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate Frontend Developer with expertise in JavaScript and React.js. 
              I love turning complex problems into simple, beautiful, and intuitive designs.
            </p>
            <p>
              With 3+ years of experience in web development, I've worked on various projects 
              ranging from small business websites to complex web applications. I'm always 
              eager to learn new technologies and take on challenging projects.
            </p>
            <div className="stats">
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
            </div>
          </div>
          <div className="about-features">
            <div className="feature-card">
              <FaCode className="feature-icon" />
              <h3>Clean Code</h3>
              <p>Writing maintainable and scalable code following best practices</p>
            </div>
            <div className="feature-card">
              <FaReact className="feature-icon" />
              <h3>Modern Frameworks</h3>
              <p>Expert in React.js and modern JavaScript ecosystem</p>
            </div>
            <div className="feature-card">
              <FaMobile className="feature-icon" />
              <h3>Responsive Design</h3>
              <p>Creating mobile-first, responsive web applications</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;