import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Swatch() {
  const images = [
    "https://img.etimg.com/thumb/width-1600,height-900,imgsize-8586,resizemode-75,msid-113090162/news/india/swachh-bharat-mission-game-changer-for-public-health-pm-modi.jpg",
    "https://cdn.optcms.com/www.indianewsnetwork.com/assets/2024/202410/20241002-wsfl20241002141as.jpg"
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 name="Swachh Bharat Mission"/>

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          <Carousel images={images} />

          <Section
            id="details"
            title="Details"
            content="The Swachh Bharat Mission, initiated by the Government of India in 2014, aims to eliminate open defecation and improve waste management across the country. It focuses on constructing household and community toilets, enhancing urban sanitation, and promoting cleanliness through various public awareness campaigns."
          />
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul>
                <li>Creates a cleaner, healthier environment, reducing pollution and health risks.</li>
                <li>Provides improved sanitation, helping to prevent waterborne diseases.</li>
                <li>Boosts awareness of hygiene, especially in rural and urban slum areas.</li>
                <li>Helps create community ownership of sanitation projects and hygiene practices.</li>
              </ul>
            }
          />
          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Rural and urban households without access to proper sanitation.</li>
                <li>Public institutions, schools, and government facilities needing sanitation improvements.</li>
              </ul>
            }
          />
          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Eligibility Check: Ensure the household or institution qualifies under the mission guidelines.</li>
                <li>Application Submission: Apply through the Swachh Bharat Mission portal or local panchayat offices.</li>
                <li>Verification and Approval: Applications are verified by local authorities, who conduct site inspections.</li>
                <li>Fund Allocation and Construction: Approved applicants receive funding or subsidies for constructing toilets.</li>
              </ul>
            }
          />
          <Section
            id="document-required"
            title="Documents Required"
            content={
              <ul>
                <li>Proof of residence and identification (Aadhaar card, voter ID).</li>
                <li>Income proof for household toilet grants.</li>
                <li>Property ownership documents for verification.</li>
                <li>Bank account details for subsidy transfer.</li>
              </ul>
            }
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Swatch;
