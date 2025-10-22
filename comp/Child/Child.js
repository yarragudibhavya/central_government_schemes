import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel'; // Importing the Carousel component

function Child() {
  const images = [
    "https://cdn.downtoearth.org.in/library/large/2017-02-08/0.03725000_1486542426_icds-anganwadi.jpg",
    "https://www.jagranjosh.com/imported/images/E/Articles/icds-poster.jpg",
    "https://www.nhm.gov.in/images/icds-anganwadi.jpg",
    "https://icds-wcd.nic.in/images/banner-home.jpg"
  ];

  return (
    <div className="pmjdy-container">
      {/* Navbar */}
      <Navbar2 name="Integrated Child Development Scheme (ICDS)" className="pmjdy-navbar" />

      <div className="main-content">
        {/* Sidebar */}
        <Sidebar className="pmjdy-sidebar" />

        {/* Content Area */}
        <div className="content-area">
          {/* Header */}
          <div className="pmjdy-header">
            <h2>Integrated Child Development Scheme (ICDS)</h2>
          </div>

          {/* Carousel */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="The Integrated Child Development Scheme (ICDS) was launched in 1975 by the Government of India. It is one of the largest and most unique programs for early childhood care and development, focusing on the health, nutrition, and education of children below 6 years, pregnant women, and lactating mothers."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <>
                <ul className="pmjdy-list">
                  <li>Supplementary Nutrition: Provides balanced and nutritious food to children, pregnant women, and lactating mothers.</li>
                  <li>Health Services: Immunization, health check-ups, and referral services through Anganwadi centers.</li>
                  <li>Early Childhood Education: Non-formal preschool education for children aged 3–6 years.</li>
                  <li>Awareness: Programs to promote health and nutrition awareness among mothers.</li>
                  <li>Integrated Services: Combines efforts of health, education, and nutrition sectors.</li>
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
                <li>Children aged 0–6 years are primary beneficiaries.</li>
                <li>Pregnant women and lactating mothers are eligible for supplementary nutrition and healthcare services.</li>
                <li>Adolescent girls in specific areas are also included under special nutrition programs.</li>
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
                <li>Visit the nearest Anganwadi center or contact an Anganwadi worker.</li>
                <li>Fill out the registration form with personal and health details.</li>
                <li>Ensure regular attendance at the Anganwadi center for availing services.</li>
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
                <li>Health Records: Vaccination and medical history</li>
                <li>Proof of Pregnancy: For pregnant women (e.g., doctor’s certificate)</li>
                <li>Child’s Birth Certificate: For children under 6 years</li>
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

export default Child;
