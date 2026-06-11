import React from 'react';
import heroImage from '../assets/hero_plant_1781178805843.png';
import './About.css';

const About = () => {
  return (
    <div className="about-page container">
      <div className="about-content-wrapper">
        <div className="about-image-container glass-card">
          <img src={heroImage} alt="Our Philosophy" className="about-image" />
        </div>
        
        <div className="about-text-content">
          <h1>Our Story</h1>
          <p className="text-muted lead-text">
            PlantAI was born from a simple idea: bringing the calm and beauty of nature into every modern workspace, without the hassle.
          </p>
          
          <div className="about-mission glass-card">
            <h3>Our Mission</h3>
            <p className="text-muted">
              We believe that everyone deserves a touch of green in their life. Our carefully curated selection of premium plants are chosen not just for their stunning aesthetics, but also for their resilience and ability to thrive in indoor environments. We pair each plant with minimalist, high-quality pots that elevate your interior design.
            </p>
          </div>
          
          <div className="about-values">
            <div className="value-item">
              <h4>Quality First</h4>
              <p className="text-muted">Every plant is hand-selected and nurtured to perfection before it reaches your door.</p>
            </div>
            <div className="value-item">
              <h4>Sustainable Design</h4>
              <p className="text-muted">Our pots are crafted from eco-friendly materials, ensuring we take care of the planet as we decorate your home.</p>
            </div>
            <div className="value-item">
              <h4>Expert Support</h4>
              <p className="text-muted">Our AI-driven care guides and human experts are always ready to help your plants flourish.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
