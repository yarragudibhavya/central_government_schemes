import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel'; // Importing Carousel component

function Food() {
  const images = [
    "https://media.geeksforgeeks.org/wp-content/uploads/20240322155613/national-food-security-act-2013.webp"
  ];

  return (
    <div className="pmjdy-container">
      {/* Navbar */}
      <Navbar2 name="National Food Security Act" className="pmjdy-navbar" />

      <div className="main-content">
        {/* Sidebar */}
        <Sidebar className="pmjdy-sidebar" />

        {/* Content Area */}
        <div className="content-area">
          {/* Header */}
          <div className="pmjdy-header">
            <h2>National Food Security Act</h2>
          </div>

          {/* Carousel */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="The National Food Security Scheme (NFSS) is an initiative by the Government of India aimed at ensuring food security for the economically vulnerable population. Enacted in 2013, the scheme provides subsidized food grains to approximately two-thirds of India's population, ensuring access to sufficient and nutritious food."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul className="pmjdy-list">
                <li>Food Subsidy: Rice, wheat, and coarse grains are provided at highly subsidized rates.</li>
                <li>Women-Centric Approach: Priority is given to women as heads of households for ration cards.</li>
                <li>Nutritional Security: Ensures better dietary intake for low-income families.</li>
                <li>Targeted Support: Special provisions for pregnant women, lactating mothers, and children under 14 years.</li>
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
                <li>BPL (Below Poverty Line) families are eligible for benefits under the scheme.</li>
                <li>Priority Households: Identified based on criteria laid out by state governments.</li>
                <li>Antyodaya Anna Yojana (AAY): Poorest households receive maximum benefits.</li>
                <li>Specific provisions for children, pregnant women, and lactating mothers.</li>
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
                <li>Visit the nearest ration office or the official NFSS portal.</li>
                <li>Fill out the application form and attach the necessary documents.</li>
                <li>Submit the application for verification by authorities.</li>
                <li>Receive a ration card upon approval.</li>
              </ul>
            }
            className="pmjdy-section"
          />

          {/* Document Required Section */}
          <Section
            id="document-requried"
            title="Document Required"
            content={
              <ul className="pmjdy-list">
                <li>Identity Proof: Aadhaar Card, Voter ID, or PAN Card</li>
                <li>Address Proof: Electricity bill, water bill, or ration card</li>
                <li>Income Proof: BPL certificate or income certificate</li>
                <li>Ration Card Application Form: Duly filled and signed</li>
                <li>Category Certificate (if applicable): SC/ST/OBC/Minority certificate</li>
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

export default Food;
