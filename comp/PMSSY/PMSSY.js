// PMMSSY.js
import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel'; // Assuming you have a Carousel component

function PMMSSY() {

  const images = [
    "https://gkinhindis.com/wp-content/uploads/2024/08/Pradhan-Mantri-Swasthya-Suraksha-Yojana-2.jpg",
    "https://gkinhindis.com/wp-content/uploads/2024/08/Pradhan-Mantri-Swasthya-Suraksha-Yojana.jpg"
  ];


  return (
    <div className="pmmssy-container">
      <Navbar2 
       name="Pradhan Mantri Swasthya Suraksha Yojana " 
       type="PMSSY" />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          {/* Carousel for images */}
          <Carousel images={images} />

          {/* Sections for PMSSY details */}
          <Section
            id="details"
            title="Details"
            content="The Pradhan Mantri Swasthya Suraksha Yojana (PMSSY) is an initiative launched by the Government of India to strengthen the healthcare infrastructure, especially in underserved areas. The primary objective of PMSSY is to make high-quality tertiary healthcare more accessible and affordable while improving the country’s medical education and training capabilities."
          />

          <Section
            id="benefits"
            title="Benefits"
            content={
              <>
                <ul>
                  <li>New AIIMS Institutions: Establishment of new AIIMS institutions across various states to provide high-quality healthcare and medical education.</li>
                  <li>Upgradation of Government Medical Colleges: Support for existing government medical colleges to improve infrastructure, including super-specialty blocks, trauma centers, and advanced equipment.</li>
                  <li>Improved Healthcare Accessibility: Enhanced healthcare services for underserved regions, ensuring that people from all socio-economic backgrounds have access to quality healthcare.</li>
                  <li>Training and Employment Opportunities: With the establishment and upgradation of medical institutions, there are increased opportunities for medical education, training, and employment for healthcare professionals.</li>
                  <li>Reduced Patient Burden on Urban Centers: By improving facilities in underserved areas, PMSSY aims to reduce the pressure on urban healthcare facilities and provide more localized treatment options.</li>
                </ul>
                <p>Who can Benefit..?</p>
                <ul>
                  <li>Patients in Underserved Areas: Individuals in rural and remote areas who previously had to travel far for advanced healthcare services.</li>
                  <li>Medical Students and Professionals: Medical students benefit from increased seats and better facilities at AIIMS and other government medical colleges.</li>
                  <li>General Public: All citizens benefit from better healthcare access, especially those who cannot afford high-cost treatments at private hospitals.</li>
                </ul>
              </>
            }
          />

          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>For Patients: There is no specific eligibility criterion for patients seeking treatment under PMSSY. Anyone can receive treatment at AIIMS and other upgraded institutions as per hospital norms.</li>
                <li>For Medical Students: Admission to AIIMS and other medical institutions follows regular admission criteria through national exams like NEET, as specified by respective medical institutions.</li>
                <li>For Institutions: Only government medical colleges identified by the Ministry of Health and Family Welfare are eligible for upgradation under PMSSY.</li>
              </ul>
            }
          />

          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Step 1: Medical Institution Selection: The Ministry of Health identifies and selects medical colleges for upgradation based on criteria like regional healthcare needs and availability of resources.</li>
                <li>Step 2: Patient Registration: For patients, there is no specific application process. Individuals can directly approach AIIMS or upgraded government hospitals for treatment.</li>
                <li>Step 3: Admission for Medical Students: Students seeking admission to AIIMS must apply through the NEET exam and follow the standard admission process.</li>
                <li>Step 4: Monitoring and Implementation: The government continuously monitors the progress of infrastructure development, facility upgrades, and healthcare quality at the new and upgraded institutions.</li>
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

export default PMMSSY;
