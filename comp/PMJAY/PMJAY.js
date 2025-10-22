// PMJAY.js
import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function PMJAY() {

  const images = [
    "https://4.bp.blogspot.com/-QJQaTQnfb0c/Xm2e8EU9J1I/AAAAAAAAJiM/jYiyN7cQA58JNdmlHkAjElrlsbqbI9GiACLcBGAsYHQ/s1600-rw/3.jpg",
    "https://th.bing.com/th/id/OIP.tWAxfOEc9egxD9GacxhvngHaCQ?w=336&h=106&c=7&r=0&o=5&dpr=1.5&pid=1.7",
    "https://th.bing.com/th/id/OIP.lwwlL_i_qzi1P3J_McWmnwHaDy?w=321&h=178&c=7&r=0&o=5&dpr=1.5&pid=1.7"
    // You can add more images as needed
  ];

  return (
    <div className="pmjay-container">
      <Navbar2  name="Pradhan Mantri Jan Arogya Yojana" 
        type="PMJAY" />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          {/* Carousel Section */}
          <Carousel images={images} />

          {/* Sections for PMJAY details */}
          <Section
            id="details"
            title="Details"
            content="The Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY) is a health insurance scheme launched by the Government of India to provide accessible and affordable healthcare to economically vulnerable families. It is one of the world’s largest health insurance programs, aiming to provide financial protection for medical treatment to millions of underserved citizens."
          />

          <Section
            id="benefits"
            title="Benefits"
            content={
              <>
                <ul>
                  <li>Financial Assistance: Covers up to ₹5 lakh per family per year for hospitalization expenses, including pre- and post-hospitalization costs.</li>
                  <li>Wide Range of Treatments: Includes over 1,500 medical procedures such as surgeries, therapies, and consultations across departments like cardiology, oncology, neurology, and orthopedics.</li>
                  <li>Cashless and Paperless Access: Treatment is cashless for the beneficiary at empaneled hospitals, reducing out-of-pocket expenses.</li>
                  <li>Free Drugs and Diagnostics: Includes the cost of drugs, diagnostics, and transport expenses during treatment.</li>
                  <li>National and Portable Coverage: Beneficiaries can avail of services across any empaneled hospital in India, not just their home state.</li>
                </ul>
                <p>Who can Benefit..?</p>
                <ul>
                  <li>Economically Disadvantaged Families: Primarily targets poor and vulnerable families identified through the SECC 2011 database.</li>
                  <li>Specific Criteria: Families without a salaried member, with a single room or kachha house, SC/ST households, and those dependent on manual labor are prioritized.</li>
                  <li>No Limit on Family Size or Age: The scheme covers all family members, without any cap on age, gender, or family size.</li>
                </ul>
              </>
            }
          />

          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Socio-Economic Background: Families listed under the SECC 2011 data, specifically from economically weaker and socially vulnerable categories.</li>
                <li>No Enrollment Fee: The scheme is free for eligible families, with no registration fee or premium to be paid.</li>
                <li>Rural and Urban Poor: Beneficiaries include rural poor (households with deprived status in SECC) and identified urban poor engaged in certain occupations (e.g., street vendors, domestic workers, cobblers, etc.).</li>
              </ul>
            }
          />

          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Step 1: Check Eligibility: Visit the PM-JAY website or mobile app (Mera PM-JAY) to check eligibility status by entering details like ration card number, mobile number, or SECC name.</li>
                <li>Step 2: Obtain E-Card: Once eligibility is confirmed, beneficiaries receive an Ayushman Card (e-card) through an empaneled hospital or Common Service Center (CSC).</li>
                <li>Verification: At the hospital, the Ayushman Card is verified for eligibility, and treatment is provided without any cash transactions.</li>
                <li>Track Claims and Treatments: Beneficiaries can check their treatment records and claim status through the PM-JAY website or mobile app.</li>
              </ul>
            }
          />

          {/* FAQ Section */}
          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default PMJAY;
