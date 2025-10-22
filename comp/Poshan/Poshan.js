import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel'; // Importing the Carousel component

function Poshan() {
  const images = [
    "https://static.mygov.in/saas/s3fs-saas/collectors/styles/large-image/public/mygov_1652186098458833.jpg"
  ];
  return (
    <div className="pmjdy-container">
      {/* Navbar */}
      <Navbar2 name="Poshan Abhiyan (National Nutrition Mission)" className="pmjdy-navbar" />

      <div className="main-content">
        {/* Sidebar */}
        <Sidebar className="pmjdy-sidebar" />

        {/* Content Area */}
        <div className="content-area">
          {/* Header */}
          <div className="pmjdy-header">
            <h2>Poshan Abhiyan (National Nutrition Mission)</h2>
          </div>

          {/* Carousel */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="Poshan Abhiyan, also known as the National Nutrition Mission, was launched in 2018 by the Government of India to improve nutritional outcomes for children, pregnant women, and lactating mothers. It aims to reduce malnutrition, stunting, undernutrition, and anemia through a targeted approach combining technology, community engagement, and policy initiatives."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <>
                <ul className="pmjdy-list">
                  <li>Reduction in Malnutrition: Focused interventions to reduce stunting, undernutrition, and anemia in children and women.</li>
                  <li>Use of Technology: Real-time monitoring using mobile applications to track progress.</li>
                  <li>Awareness Campaigns: Nationwide campaigns to educate people about healthy nutrition practices.</li>
                  <li>Improved Public Health: Enhanced access to nutritional supplements and healthcare services.</li>
                </ul>
              </>
            }
            className="pmjdy-section"
          />

          {/* Eligibility Section */}
          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul className="pmjdy-list">
                <li>Children below 6 years of age are the primary beneficiaries.</li>
                <li>Pregnant women and lactating mothers are eligible for support and nutritional interventions.</li>
                <li>Special focus is given to economically weaker sections and rural areas.</li>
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
                <li>Contact your nearest Anganwadi center or government healthcare facility.</li>
                <li>Register for nutritional services by providing required personal and health details.</li>
                <li>Participate in community awareness programs organized under Poshan Abhiyan.</li>
              </ul>
            }
            className="pmjdy-section"
          />

          {/* Documents Required Section */}
          <Section
            id="document-required"
            title="Documents Required"
            content={
              <ul className="pmjdy-list">
                <li>Identity Proof: Aadhaar Card, Voter ID, or Ration Card</li>
                <li>Health Records: Immunization details and medical history</li>
                <li>Proof of Pregnancy: For pregnant women (e.g., doctor’s certificate)</li>
                <li>Income Certificate: For availing of benefits under EWS category</li>
                <li>Child’s Birth Certificate: For children below 6 years</li>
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

export default Poshan;
