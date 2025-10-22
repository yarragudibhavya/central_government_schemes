import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';
import "../../App.css";

function Awas() {
  const images = [
    "https://www.orfonline.org/public/uploads/posts/image/PMAY-G-scheme.jpg",
    "https://static.bankbazaar.com/images/india/infographic/pradhan-mantri-awas-yojana.webp",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRowie7bRbaZSogTv5kcaRXXS8rTO-eJm3OA&s",
    "https://i0.wp.com/jsbinfrastructures.com/blog/wp-content/uploads/2021/06/home-loans-under-PMAY.jpg?fit=1200%2C630&ssl=1",
  ];

  return (
    <div className="pmjdy-container">
      {/* Navbar */}
      <Navbar2 name="Pradhan Mantri Awas Yojana (PMAY)" className="pmjdy-navbar" />

      <div className="main-content">
        {/* Sidebar */}
        <Sidebar className="pmjdy-sidebar" />

        {/* Content Area */}
        <div className="content-area">
          {/* Header */}
         
          {/* Carousel */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="Pradhan Mantri Awas Yojana (PMAY) is a government initiative in India launched in 2015 to provide affordable housing for all by 2022. It aims to construct affordable homes in urban and rural areas, focusing on the economically weaker sections (EWS), low-income groups (LIG), and middle-income groups (MIG)."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul className="pmjdy-list">
                <li>Subsidized Interest Rates: Home loan subsidies of 3% to 6.5% depending on income level.</li>
                <li>Preference to Women: Female members of the family are prioritized for home ownership.</li>
                <li>Focus on Minorities: SC/ST/OBC, differently-abled, and minorities are given priority.</li>
                <li>Green and Sustainable Technology: Emphasis on using eco-friendly and sustainable building practices.</li>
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
                <li>Must not already own a pucca (permanent) house in India.</li>
                <li>EWS (Economically Weaker Section): Annual household income up to INR 3 lakh.</li>
                <li>LIG (Low Income Group): Annual household income between INR 3 lakh and INR 6 lakh.</li>
                <li>Women, differently-abled, and elderly are given preference.</li>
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
                <li>Visit the official PMAY website: PMAY (Urban) or PMAY (Rural).</li>
                <li>Fill out the required details in the form.</li>
                <li>Upload necessary documents and submit.</li>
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
                <li>Identity Proof: Aadhaar Card, Voter ID, or PAN Card.</li>
                <li>Income Proof: Salary slip, income certificate, or tax returns.</li>
                <li>Bank Statements: Last six months of bank account transactions.</li>
                <li>Proof of Address: Electricity bill, water bill, or ration card.</li>
                <li>Declaration Form: To certify you or your family members don’t own a pucca house.</li>
                <li>Category Certificate (if applicable): SC/ST/OBC/Minority certificate.</li>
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

export default Awas;
