// PMFBY.js
import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function PMFBY() {
  const images = [
    "https://formalnews.in/wp-content/uploads/2020/07/Pradhan-Mantri-Fasal-Bima-scheme-768x438.jpg",
    "https://i0.wp.com/www.insurancesamadhan.com/blog/wp-content/uploads/2022/09/Pradhan-Mantri-Fasal-Bima-Yojana.jpg?resize=1024%2C576&ssl=1",
    "https://th.bing.com/th/id/OIP.DqamVa0TeS9btFBmpy5laQHaDt?w=800&h=400&rs=1&pid=ImgDetMain",
    // Add more images if needed
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 name="Pradhan Mantri Fasal Bima Yojana "  type="PMFBY" />

      <div className="main-content">
        <Sidebar />
        <div className="content-area">
         
          {/* Image Carousel */}
          <Carousel images={images} />

          <Section 
            id="details"
            title="Details"
            content="The Pradhan Mantri Fasal Bima Yojana (PMFBY) is a government-backed crop insurance scheme in India that aims to provide financial support to farmers who suffer crop loss due to natural calamities, pests, or diseases."
          />

          <Section 
            id="benefits"
            title="Benefits"
            content={
              <>
                <ul>
                  <li>Financial Protection: Farmers get financial compensation for crop losses caused by natural disasters, pests, and diseases.</li>
                  <li>Affordable Premiums: The scheme has a low premium rate (1.5% for Rabi crops, 2% for Kharif crops, 5% for commercial/horticulture crops), while the rest is covered by the government.</li>
                  <li>Income Stability: Ensures stability in farmers' income by compensating for losses, helping them repay loans and reinvest in future farming.</li>
                  <li>Direct Bank Transfer (DBT): Insurance claims are directly transferred to the farmer's bank account, ensuring transparency.</li>
                </ul>
                <p>Who can Benefit?</p>
                <ul>
                  <li>Farmers engaged in notified crops under the scheme.</li>
                  <li>Loanee Farmers: Those with crop loans from financial institutions are mandatorily covered.</li>
                  <li>Non-Loanee Farmers: Voluntary enrollment for farmers without crop loans.</li>
                  <li>Sharecroppers and Tenant Farmers can also benefit.</li>
                </ul>
              </>
            }
          />

          <Section 
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Notified Crops: Only farmers growing crops notified by the state government for that season are eligible.</li>
                <li>Location: The scheme covers only the areas notified by the respective State/UT governments.</li>
                <li>Registration: Farmers must be registered with the scheme either through their bank (for loanee farmers) or through enrollment in state-authorized centers (for non-loanee farmers).</li>
              </ul>
            }
          />

          <Section 
            id="PMFBY-application-process"
            title="PMFBY Application Process"
            content={
              <ul>
                <li>Offline Enrollment: Farmers can visit local banks or Common Service Centers (CSCs) to fill out the PMFBY form. Required documents: Aadhaar card, bank passbook, land records, and other relevant details.</li>
                <li>Online Enrollment: Visit the official PMFBY portal. Register using Aadhaar and bank details. Complete the PMFBY application form with crop and field details, and upload necessary documents.</li>
                <li>Verification: The authorities verify the documents and land details.</li>
                <li>Premium Payment: Farmers pay the required premium based on the crop type.</li>
                <li>Receipt and Policy Number: Farmers receive a receipt and policy number for future claims and inquiries.</li>
              </ul>
            }
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default PMFBY;
