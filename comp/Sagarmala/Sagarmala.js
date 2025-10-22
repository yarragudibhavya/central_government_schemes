import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Sagarmala() {
  const images = [
   

    "https://www.constructionplacements.com/wp-content/uploads/2018/04/sagarmala.jpg.webp"

    // Add more image URLs as needed
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 name="Sagarmala Project" type="Sagarmala" />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          <Carousel images={images} />
          
          <Section
            id="details"
            title="Details"
            content="The Sagarmala Project, initiated by the Ministry of Ports, Shipping, and Waterways, focuses on port modernization, connectivity enhancement, and the development of coastal communities. It aims to strengthen port-led infrastructure and promote maritime trade."
          />
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul>
                <li>Modernizes ports, reducing shipping and logistics costs.</li>
                <li>Boosts local employment and economic growth in coastal areas.</li>
                <li>Encourages the development of coastal industrial clusters.</li>
                <li>Enhances trade efficiency by integrating ports with major transport networks.</li>
              </ul>
            }
          />
          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Primarily focused on coastal states and communities involved in maritime trade.</li>
                <li>Eligibility for specific benefits or incentives is determined by project requirements and local authority regulations.</li>
              </ul>
            }
          />
          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Project Identification: Coastal states and local authorities identify needs for port infrastructure or industrial development.</li>
                <li>Submission and Feasibility Assessment: Proposals submitted to the Ministry undergo feasibility and environmental impact assessments.</li>
                <li>Funding and Approval: Once approved, funds are allocated, and project execution begins with local and private partnerships.</li>
                <li>Implementation and Monitoring: The Ministry oversees project execution and adherence to environmental standards.</li>
              </ul>
            }
          />
          <Section
            id="document-required"
            title="Documents Required"
            content={
              <ul>
                <li>Project proposal including feasibility studies.</li>
                <li>Environmental and coastal impact reports.</li>
                <li>Land ownership or acquisition documents.</li>
                <li>Financial and industrial investment plans.</li>
              </ul>
            }
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Sagarmala;
