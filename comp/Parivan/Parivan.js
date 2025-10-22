import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel'; // Importing Carousel component
import "../../App.css";

function Parivahan() {
  const images = [
    "https://vakilsearch.com/blog/wp-content/uploads/2023/05/Pradhan-Mantri-Gram-Parivahan-Yojana.jpg"
  ];

  return (
    <div className="pmjdy-container">
      {/* Navbar */}
      <Navbar2 name="Pradhan Mantri Gram Parivahan Yojana" type="PMGPY" className="pmjdy-navbar" />

      <div className="main-content">
        {/* Sidebar */}
        <Sidebar className="pmjdy-sidebar" />

        {/* Content Area */}
        <div className="content-area">
          {/* Header */}
          <div className="pmjdy-header">
            <h2>Pradhan Mantri Gram Parivahan Yojana</h2>
          </div>

          {/* Carousel */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="Pradhan Mantri Gram Parivahan Yojana is a rural transportation scheme introduced by the Government of India to enhance public transport connectivity in rural areas. It aims to improve access to essential services like education, healthcare, and markets, thereby boosting the rural economy."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul className="pmjdy-list">
                <li>Rural Connectivity: Enhances transportation facilities for people living in remote villages by connecting them to nearby towns and essential services.</li>
                <li>Employment Opportunities: Promotes rural entrepreneurship by encouraging SHGs to manage transport services, creating jobs in the transportation sector.</li>
                <li>Boost to Local Economy: Improves access to markets for farmers and traders, facilitating the sale of agricultural produce and other goods.</li>
                <li>Affordable Travel: Offers cost-effective transport options for rural citizens, reducing their dependence on private or expensive services.</li>
                <li>Social Empowerment: Empowers women-led SHGs to take ownership of public transport projects, fostering economic independence.</li>
                <li>Environmental Benefits: Promotes eco-friendly transportation options, such as electric or fuel-efficient vehicles.</li>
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
                <li>For Individuals/Groups:
                  <ul>
                    <li>Must be a part of a registered Self-Help Group (SHG).</li>
                    <li>Preference is given to women-led SHGs and rural entrepreneurs.</li>
                    <li>Applicants should belong to a rural area covered under the scheme.</li>
                    <li>Must have a valid driver’s license for vehicle operation.</li>
                  </ul>
                </li>
                <li>For Villages:
                  <ul>
                    <li>Villages lacking adequate public transport facilities are prioritized.</li>
                    <li>Regions with difficult terrain or poor connectivity receive special attention.</li>
                  </ul>
                </li>  
                <li>Financial Status:
                  <ul>
                    <li>Low-income groups or beneficiaries of other government welfare schemes are prioritized.</li>                
                  </ul>
                </li>  
                <li>Other Requirements:
                  <ul>
                    <li>Applicants should have the financial capacity to manage and operate transport services with partial government assistance.</li>                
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
                <li><span>step1:</span> Check announcements from the Ministry of Rural Development or local Gram Panchayat for scheme details and application availability.</li>
                <li><span>step2:</span> Gather required documents such as Aadhar card, address proof, SHG registration certificate, income proof, and a valid driver’s license.</li>
                <li><span>step3:</span> Submit the application form along with required documents to the local Panchayat or Block Development Office.</li>
                <li><span>step4:</span> Purchase vehicles as per the scheme guidelines (eco-friendly or public transport-compliant vehicles).</li>
                <li><span>step5:</span> Start operating the service, adhering to route and fare guidelines prescribed by the authorities.</li>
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

export default Parivahan;
