import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Solar() {
  const images = [
    "https://shrisolar.com/wp-content/uploads/2024/04/maxresdefault.jpg",
    "https://img.jagranjosh.com/imported/images/E/GK/Jawaharlal-Nehru-National-Solar-Mission-(JNNSM).webp"
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 name=" National Solar Mission"  type={"solar"}/>

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          <Carousel images={images} />

          <Section
            id="details"
            title="Details"
            content="The National Solar Mission, launched under the National Action Plan on Climate Change, aims to increase India’s solar energy capacity to meet renewable energy targets. The mission's goals include promoting sustainable growth while reducing carbon emissions and dependency on fossil fuels."
          />
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul>
                <li>Reduces reliance on fossil fuels, decreasing greenhouse gas emissions.</li>
                <li>Provides affordable electricity for rural and remote areas.</li>
                <li>Creates jobs in the solar energy sector, promoting economic growth.</li>
                <li>Promotes sustainable energy, aligning with global climate goals.</li>
              </ul>
            }
          />
          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Eligible participants include individuals, businesses, institutions, and government bodies interested in installing solar power systems.</li>
                <li>Subsidies are often available for rooftop solar systems installed by households and commercial entities.</li>
              </ul>
            }
          />
          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Identify Scheme: Choose a suitable scheme within the National Solar Mission, such as rooftop solar installations or grid-connected projects.</li>
                <li>Submit Application: Apply through the state’s renewable energy agency or via the Solar Energy Corporation of India (SECI).</li>
                <li>Approval and Assessment: Applications are assessed for eligibility, project feasibility, and funding requirements.</li>
                <li>Installation and Monitoring: Approved projects proceed with installations, often with subsidies, and are monitored for performance.</li>
              </ul>
            }
          />
          <Section
            id="document-required"
            title="Documents Required"
            content={
              <ul>
                <li>Proof of identity and residence (Aadhaar, voter ID, etc.).</li>
                <li>Property documents for rooftop installations.</li>
                <li>Project plan detailing energy needs and installation requirements.</li>
                <li>Financial documents if subsidies or loans are involved.</li>
              </ul>
            }
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Solar;
