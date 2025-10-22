import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Beti() {

  const images = [
    "https://i0.wp.com/iasnext.com/wp-content/uploads/2024/02/Beti-Bachao-Beti-Padhao.webp",
    "https://kulhaiya.com/wp-content/uploads/0202/01/Nibandh-On-Beti-Bachao-Beti-Padhao--768x538.jpg"
  ];
  return (
    <div className="beti-container">
      <Navbar2 
        name="Beti Bachao Beti Padhao" 
        type="BBBP"
      />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          
        <Carousel images={images} />

          <Section 
            id="details" 
            title="Details" 
            content="The Beti Bachao Beti Padhao (BBBP) scheme, launched by the Government of India in 2015, aims to address the declining child sex ratio and promote the education and welfare of the girl child. This initiative promotes gender equality and encourages the social, educational, and economic empowerment of girls." 
          />
          <Section 
            id="benefits" 
            title="Benefits" 
            content={
              <>
                <ul>
                  <li>Financial Assistance: The scheme provides financial incentives to encourage the education and welfare of girls.</li>
                  <li>Access to Education: BBBP promotes girls' access to quality education and supports initiatives to improve educational infrastructure.</li>
                  <li>Enhanced Protection and Support: Focuses on the overall health and protection of the girl child, including immunizations, nutrition, and welfare services.</li>
                  <li>Promotion of Gender Equality: The scheme advocates for gender equality and encourages communities to support girls' empowerment and social status.</li>
                </ul>
                <p>Who can Benefit..?</p>
                <ul>
                  <li>Job Creation: Local cooks and staff get employment opportunities.</li>
                  <li>Primary & Upper Primary Students: Children in government schools (Classes 1-8) and recognized institutions.</li>
                  <li>Age Group: Children aged 6-14 years.</li>
                  <li>Location: Available across all states and union territories in India.</li>
                </ul>
              </>
            }
          />
          <Section 
            id="eligibility" 
            title="Eligibility" 
            content={
              <ul>
                <li>Gender Specificity: Female children are the primary beneficiaries.</li>
                <li>Age Limit: Generally applies to girl children up to 10 years old, with some states setting up sub-schemes for different age groups.</li>
              </ul>
            } 
          />
          <Section 
            id="application-process" 
            title="Application Process" 
            content={
              <ul>
                <li>Visit Nearest Bank/Post Office: Parents/guardians of girl children can open a Sukanya Samriddhi Account under the BBBP scheme at authorized banks or post offices.</li>
                <li>Form Submission: Fill in the required application form and provide necessary documents.</li>
                <li>Verification: The authorities will verify the application, and the account is usually opened within a few working days.</li>
                <li>Contribution and Interest: After account setup, contributions can be made, and they will accrue interest as per government guidelines.</li>
              </ul>
            } 
          />
          <Section 
            id="document-required" 
            title="Documents Required" 
            content={
              <ul>
                <li>Birth Certificate of the Girl Child</li>
                <li>Proof of Identity and Address of Parents/Guardians</li>
                <li>Aadhar Card and PAN Card of Parents/Guardians</li>
                <li>Passport-size Photograph of the Girl Child and Guardian</li>
                <li>Bank Account Details or Post Office Savings Account Information</li>
              </ul>
            } 
          />
          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Beti;
