import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function ICDS() {

  const images = [
    "https://i.ytimg.com/vi/gDdrWwX8J_0/maxresdefault.jpg",
    "https://d18x2uyjeekruj.cloudfront.net/wp-content/uploads/2020/01/icds.jpg"
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 
        name="Integrated Child Development Services" 
        type="ICDS" 
      />

      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <Carousel images={images} />

          <Section 
            id="details" 
            title="Details" 
            content="The Integrated Child Development Services (ICDS) scheme is one of India's flagship programs to improve the health, nutrition, and development of young children and mothers. Launched in 1975 by the Government of India, it provides essential services like supplementary nutrition, health check-ups, immunization, early childhood education, and more to children under 6 years and pregnant and lactating mothers." 
          />

          <Section 
            id="benefits" 
            title="Benefits" 
            content={
              <ul>
                <li>Improved Child Health: Reduces malnutrition, promotes immunization, and provides health check-ups.</li>
                <li>Early Education: Provides early childhood education to aid cognitive and social development.</li>
                <li>Support for Mothers: Offers nutritional support and health education to pregnant and lactating mothers.</li>
                <li>Reduction in Mortality Rates: Helps reduce infant and maternal mortality rates through timely health interventions.</li>
              </ul>
            } 
          />

          <Section 
            id="eligibility" 
            title="Eligibility" 
            content={
              <ul>
                <li>Children aged 0-6 years are eligible for nutrition and education services.</li>
                <li>Pregnant and lactating women and adolescent girls are eligible for certain nutrition and health services.</li>
                <li>Primarily aimed at families from low-income groups, though there are no strict income limits.</li>
              </ul>
            } 
          />

          <Section 
            id="application-process" 
            title="Application Process" 
            content={
              <ul>
                <li>Visit Local Anganwadi Center: Interested beneficiaries should approach the nearest Anganwadi center.</li> 
                <li>Registration: Register at the Anganwadi center by providing the necessary details and documents.</li>
                <li>Verification: The Anganwadi worker will verify the eligibility of the applicant.</li>
                <li>Enrollment and Service Access: Once registered, beneficiaries can start receiving nutrition, healthcare, and education services as applicable.</li>
              </ul>
            } 
          />

          <Section 
            id="document-required" 
            title="Documents Required" 
            content={
              <ul>
                <li>Identification Proof (Aadhar Card, Voter ID, or similar)</li>
                <li>Birth Certificate of Child (if applying for child services)</li>
                <li>Pregnancy Proof (Maternity certificate or ANC records for pregnant women)</li>
                <li>Address Proof (Ration Card, Aadhar Card, etc.)</li>
                <li>Bank Account Details (if required for certain benefits or transfers)</li>
              </ul>
            } 
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default ICDS;
