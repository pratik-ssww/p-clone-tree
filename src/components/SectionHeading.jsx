import React from 'react';
import './SectionHeading.css';

const SectionHeading = ({ title }) => {
  return (
    <div className="section-heading-container">
      <h2 className="section-heading">
        <span className="bracket">[</span>
        <span className="title-text">{title}</span>
        <span className="bracket">]</span>
      </h2>
    </div>
  );
};

export default SectionHeading;
