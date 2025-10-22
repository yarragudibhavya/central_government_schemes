import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';
import "../../App.css";

function AMRUT() {
  const images = [
    "https://currentaffairs.khanglobalstudies.com/wp-content/uploads/2024/08/1_SDqx9nFGjuX6k53RzyJCrw.webp"
  ];

  return (
    <div className="pmjdy-container">
      {/* Navbar */}
      <Navbar2 name="Atal Mission for Rejuvenation and Urban Transformation"         type="AMRUT"  />

      <div className="main-content">
        {/* Sidebar */}
        <Sidebar className="pmjdy-sidebar" />

        {/* Content Area */}
        <div className="content-area">
          {/* Header */}
          <div className="pmjdy-header">
            <h2>Atal Mission for Rejuvenation and Urban Transformation</h2>
          </div>

          {/* Carousel */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="AMRUT, or the Atal Mission for Rejuvenation and Urban Transformation, is a Government of India initiative launched in 2015 to improve basic urban infrastructure in selected cities across the country. The mission focuses on providing clean drinking water, improving sewerage networks, creating green spaces, and promoting public transportation to enhance the quality of life in urban areas."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul className="pmjdy-list">
                <li>Improved water supply and sewerage facilities in urban areas.</li>
                <li>Creation of green spaces and parks for urban rejuvenation.</li>
                <li>Promotion of public transportation to reduce pollution and congestion.</li>
                <li>Enhances urban infrastructure and citizen quality of life.</li>
              </ul>
            }
            className="pmjdy-section"
          />

          {/* Eligibility Section */}
          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul className="pmjdy-list">
                <li>Cities with a population of over 100,000 are eligible.</li>
                <li>State capitals and heritage towns with significant tourist or cultural importance.</li>
                <li>Urban Local Bodies (ULBs) for preparing project proposals and implementation.</li>
              </ul>
            }
            className="pmjdy-section"
          />

          {/* Application Process Section */}
          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul className="pmjdy-list">
                <li>City prepares a Service Level Improvement Plan (SLIP) identifying projects.</li>
                <li>State consolidates SLIPs into the State Annual Action Plan (SAAP).</li>
                <li>SAAP is submitted to the Ministry of Housing and Urban Affairs for approval.</li>
                <li>Upon approval, funding and implementation begin as per the roadmap.</li>
              </ul>
            }
            className="pmjdy-section"
          />

          {/* Document Required Section */}
          <Section
            id="document-required"
            title="Document Required"
            content={
              <ul className="pmjdy-list">
                <li>Service Level Improvement Plan (SLIP).</li>
                <li>State Annual Action Plan (SAAP).</li>
                <li>Detailed Project Reports (DPRs).</li>
                <li>Citizen Engagement Records for transparency.</li>
                <li>Implementation Roadmap with milestones and monitoring plans.</li>
              </ul>
            }
            className="pmjdy-section"
          />

          {/* FAQ */}
          <FAQ className="pmjdy-faq" />
        </div>
      </div>
    </div>
  );
}

export default AMRUT;
