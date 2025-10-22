// src/components/SchemeDetails.js
import React from "react";

function SchemeDetails({ scheme }) {
  if (!scheme) {
    return <div>Please select a scheme to view the details.</div>;
  }

  return (
    <div className="scheme-details">
      <h1>{scheme.category}</h1>
      <h2>{scheme.title}</h2>
      <p>{scheme.details}</p>
      <h3>Eligibility</h3>
      <ul>
        {scheme.eligibility.map((eligibility, index) => (
          <li key={index}>{eligibility}</li>
        ))}
      </ul>
      <h3>Benefits</h3>
      <ul>
        {scheme.benefits.map((benefit, index) => (
          <li key={index}>{benefit}</li>
        ))}
      </ul>
      <h3>Application Process</h3>
      <ul>
        {scheme.applicationProcess.map((process, index) => (
          <li key={index}>{process}</li>
        ))}
      </ul>
      <h3>FAQs</h3>
      <ul>
        {scheme.faq.map((item, index) => (
          <li key={index}>
            <strong>{item.question}</strong>
            <p>{item.answer}</p>
          </li>
        ))}
      </ul>
      <h3>Images</h3>
      <div className="scheme-images">
        {scheme.images.map((image, index) => (
          <img key={index} src={image} alt={`scheme ${index}`} />
        ))}
      </div>
    </div>
  );
}

export default SchemeDetails;
