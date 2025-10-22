import React from 'react';
import './section.css';

function Section({ id, title, content }) {
  return (
    <div id={id} className="section">
      <h2 className="section-title">{title}</h2>
      <div className="section-content">{content}</div>
    </div>
  );
}

export default Section;
