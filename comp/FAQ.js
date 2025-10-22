import React, { useState } from "react";
import "./FAQ.css";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div id="faq" className="faq-section">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="faq-list">
        <div
          className={`faq-item ${activeIndex === 0 ? "active" : ""}`}
          onClick={() => toggleAccordion(0)}
        >
          <div className="faq-question">
            Q1: Who can apply on the National Scholarship Portal?
            <span className={`arrow ${activeIndex === 0 ? "rotate" : ""}`}></span>
          </div>
          <div className="faq-answer">
            A1: Students from Class 1 to Ph.D. level can apply, provided they meet the eligibility criteria of the specific scholarship. The portal hosts scholarships from central and state governments for minority, economically weaker, and differently-abled students.
          </div>
        </div>
        <div
          className={`faq-item ${activeIndex === 1 ? "active" : ""}`}
          onClick={() => toggleAccordion(1)}
        >
          <div className="faq-question">
            Q2: Are there any fees for registering on NSP?
            <span className={`arrow ${activeIndex === 1 ? "rotate" : ""}`}></span>
          </div>
          <div className="faq-answer">
            A2: No, the registration and application process on the NSP is entirely free.
          </div>
        </div>
        <div
          className={`faq-item ${activeIndex === 2 ? "active" : ""}`}
          onClick={() => toggleAccordion(2)}
        >
          <div className="faq-question">
            Q3: Can students apply for multiple scholarships?
            <span className={`arrow ${activeIndex === 2 ? "rotate" : ""}`}></span>
          </div>
          <div className="faq-answer">
            A3: Students can apply for multiple scholarships if they meet the eligibility criteria, but it is advised to review guidelines since some scholarships do not allow concurrent benefits.
          </div>
        </div>
        <div
          className={`faq-item ${activeIndex === 3 ? "active" : ""}`}
          onClick={() => toggleAccordion(3)}
        >
          <div className="faq-question">
            Q4: How can I check the status of my application?
            <span className={`arrow ${activeIndex === 3 ? "rotate" : ""}`}></span>
          </div>
          <div className="faq-answer">
            A4: Students can log in to the NSP and go to the "Check Your Status" section to track the status of their application.
          </div>
        </div>
        <div
          className={`faq-item ${activeIndex === 4 ? "active" : ""}`}
          onClick={() => toggleAccordion(4)}
        >
          <div className="faq-question">
            Q5: How is the scholarship amount disbursed?
            <span className={`arrow ${activeIndex === 4 ? "rotate" : ""}`}></span>
          </div>
          <div className="faq-answer">
            A5: The scholarship amount is disbursed directly to the student's bank account through Direct Benefit Transfer (DBT).
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQ;
