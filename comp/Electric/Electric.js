import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel'; // Importing Carousel component
import "../../App.css";

function Electric() {
  const images = [
    "https://www.bankersadda.com/wp-content/uploads/multisite/2022/09/03180908/FAME-India-Faster-Adoption-and-Manufacturing-of-Hybrid-Electric-Vehicles-in-India.png"
  ];
  return (
    <div className="pmjdy-container">
      {/* Navbar */}
      <Navbar2 name="Faster Adoption and Manufacturing of Hybrid and Electric Vehicles -FAME" className="pmjdy-navbar" />

      <div className="main-content">
        {/* Sidebar */}
        <Sidebar className="pmjdy-sidebar" />

        {/* Content Area */}
        <div className="content-area">
          {/* Header */}
          <div className="pmjdy-header">
            <h2>Faster Adoption and Manufacturing of Hybrid and Electric Vehicles (FAME)</h2>
          </div>

          {/* Carousel */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="The Faster Adoption and Manufacturing of Hybrid and Electric Vehicles (FAME) scheme, launched by the Government of India in 2015 under the National Electric Mobility Mission Plan (NEMMP), is a flagship initiative aimed at promoting eco-friendly and sustainable transportation. The scheme incentivizes the adoption of electric and hybrid vehicles by providing subsidies to buyers and manufacturers while fostering the development of critical infrastructure such as charging stations. With its two phases—FAME-I (2015–2019) and FAME-II (2019 onwards)—the program focuses on reducing carbon emissions, decreasing dependency on fossil fuels, and boosting the domestic EV industry. By enabling cleaner and greener mobility, the FAME scheme aligns with India’s vision of achieving environmental sustainability and energy independence."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul className="pmjdy-list">
                <li>Environmental Impact:
                  <ul>
                    <li>Reduction in air pollution and greenhouse gas emissions.</li>
                    <li>Promotes the use of cleaner and sustainable energy sources.</li>
                  </ul>
                </li>
                <li>Financial Incentives:
                  <ul>
                    <li>Subsidies on electric vehicles (EVs) such as e-bikes, e-rickshaws, cars, and buses.</li>
                    <li>Incentives up to ₹1.5 lakh per EV for manufacturers and buyers.</li>
                  </ul>
                </li>
                <li>Economic Boost: Boost to startups and established businesses in green technology.</li>
                <li>Energy Independence: Reduction in dependence on fossil fuels and crude oil imports.</li>
                <li>Enhanced Infrastructure: Development of charging stations and battery-swapping infrastructure.</li>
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
                <li>For Individuals:
                  <ul>
                    <li>Must be a resident of India.</li>
                    <li>Should purchase an EV from a registered dealership.</li>
                    <li>Eligible for incentives only on vehicles complying with specific performance criteria, including battery capacity, speed, and efficiency.</li>
                  </ul>
                </li>
                <li>For Manufacturers:
                  <ul>
                    <li>Must be registered and comply with the scheme’s guidelines for vehicle production.</li>
                    <li>Vehicles should have advanced battery technologies (e.g., lithium-ion).</li>
                  </ul>
                </li>  
                <li>For Fleet Operators:
                  <ul>
                    <li>Must use the vehicles for public transport or commercial purposes.</li>                
                  </ul>
                </li>  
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
                <li><span>step1:</span> Visit the authorized EV dealership or manufacturer.</li>
                <li><span>step2:</span> Check for eligible vehicles under the FAME scheme.</li>
                <li><span>step3:</span> Submit identification and purchase details.</li>
                <li><span>step4:</span> The subsidy amount is automatically reduced from the vehicle’s price at the dealership.</li>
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

export default Electric;
