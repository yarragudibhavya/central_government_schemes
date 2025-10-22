import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Vandan() {

  const images = [
    "https://www.probusinsurance.com/wp-content/uploads/2024/08/Pradhan-Mantri-Matru-Vandana-Yojana.jpg",
    "https://bhulekhbhoomi.com/wp-content/uploads/2024/08/Pradhan-Mantri-Matru-Vandana-Yojana-1.jpg"
  ];
  return (
    <div className="vandan-container">
      <Navbar2 
        name="Pradhan Mantri Matru Vandana Yojana" 
        type="PMMVY" 
      />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
         

         <Carousel images={images}/>

          <Section 
            id="details" 
            title="Details" 
            content="Pradhan Mantri Matru Vandana Yojana (PMMVY) is a maternity benefit program launched by the Government of India. The scheme provides financial support to pregnant and lactating mothers to help them with nutritional and medical needs. PMMVY aims to improve maternal health, reduce maternal mortality, and encourage healthy practices during pregnancy." 
          />
          <Section 
            id="benefits" 
            title="Benefits" 
            content={
              <>
                <ul>
                  <li>Financial Support: Helps partially cover the expenses during pregnancy and after childbirth, especially for women from economically weaker sections.</li>
                  <li>Healthcare: Encourages pregnant women to attend check-ups and immunization sessions, which promotes better maternal and child health.</li>
                  <li>Reduction in Malnutrition: Supports better nutrition for both mother and child, which helps to combat maternal and infant malnutrition.</li>
                </ul>
              </>
            } 
          />
          <Section 
            id="eligibility" 
            title="Eligibility" 
            content={
              <ul>
                <li>Beneficiary Type: Pregnant and lactating women (PLW).</li>
                <li>First Birth: The scheme is applicable only to the first living child of the family.</li>
                <li>Citizenship: The applicant must be an Indian citizen.</li>
                <li>Exclusions: Beneficiaries already receiving similar benefits under other government maternity benefit schemes are not eligible.</li>
              </ul>
            } 
          />
          <Section 
            id="application-process" 
            title="Application Process" 
            content={
              <ul>
                <li>Visit the Nearest Anganwadi Centre or Health Facility: Beneficiaries can register at Anganwadi centers or approved health facilities.</li>
                <li>Fill the Application Form: Submit the PMMVY application form and provide the required documents.</li>
                <li>Verification Process: The authorities will verify the details and process the application.</li>
                <li>Payment in Installments: Upon successful verification, the financial assistance will be disbursed in three installments to the bank/post office account provided by the beneficiary.</li>
              </ul>
            } 
          />
          <Section 
            id="document-required" 
            title="Document Required" 
            content={
              <ul>
                <li>Duly Filled Application Form (Form 1A, 1B, and 1C)</li>
                <li>Aadhar Card of the Applicant</li>
                <li>Bank/Post Office Account Passbook</li>
                <li>Identity Proof and Address Proof of the Applicant</li>
                <li>Maternity Certificate (if applicable)</li>
                <li>Birth Certificate of the Child (for the third installment)</li>
              </ul>
            } 
          />
          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Vandan;
