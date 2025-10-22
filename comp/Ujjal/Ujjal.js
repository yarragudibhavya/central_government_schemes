import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Ujjal() {
  const images = [
    "https://www.india.gov.in/sites/upload_files/npi/files/spotlights/ujjwala-yojana-inner.jpg",
    "https://biharbhumilandrecord.com/wp-content/uploads/2024/09/Pradhan-Mantri-Ujjwala-Yojana-1024x512.webp"
    // Add more image URLs as needed
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 name="Pradhan Mantri Ujjwala Yojana" />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          <Carousel images={images} />

          <Section
            id="details"
            title="Details"
            content="The Pradhan Mantri Ujjwala Yojana aims to provide free LPG (Liquefied Petroleum Gas) connections to economically disadvantaged households. It was introduced to reduce indoor air pollution caused by using solid fuels like firewood and coal, which can lead to respiratory health issues."
          />
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul>
                <li>Reduces indoor air pollution, leading to better respiratory health.</li>
                <li>Decreases the time spent on gathering fuel, allowing more time for education and employment.</li>
                <li>Provides an environmentally friendly fuel alternative to wood and coal.</li>
                <li>Promotes women's health and safety by reducing dependence on hazardous fuel.</li>
              </ul>
            }
          />
          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Families identified as Below Poverty Line (BPL) by the Socio-Economic Caste Census (SECC).</li>
                <li>Special categories, such as SC/ST households, PMAY (Gramin) beneficiaries, and others as specified by the government.</li>
              </ul>
            }
          />
          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Obtain Application Form: Forms are available online on the Ujjwala Yojana website or from local LPG distributors.</li>
                <li>Complete and Submit Form: Submit the form with required documents at an LPG distributor office.</li>
                <li>Verification: Eligibility is verified, and if approved, the beneficiary receives a free LPG connection.</li>
                <li>Receive LPG Cylinder: Once verified, the beneficiary receives the initial LPG cylinder, regulator, and pipe.</li>
              </ul>
            }
          />
          <Section
            id="document-required"
            title="Documents Required"
            content={
              <ul>
                <li>Aadhaar card or another government-issued ID.</li>
                <li>BPL certificate issued by local authority or SECC data proof.</li>
                <li>Bank account details for any financial transactions.</li>
                <li>Address proof for LPG installation.</li>
              </ul>
            }
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Ujjal;
