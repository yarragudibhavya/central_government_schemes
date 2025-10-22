import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Sadak() {

  const images = [
   "https://currentaffairs.adda247.com/wp-content/uploads/multisite/sites/5/2022/07/06184243/Pradhan-Mantri-Gram-Sadak-Yojana.png",
   "https://upefa.com/wp-content/uploads/2024/03/Pradhan-Mantri-Gram-Sadak-Yojana.jpg"
    // Add more image URLs here as needed
  ];

  return (
    <div className="pmjdy-container"> {/* Using the same container class from PMJDY */}
      <Navbar2
        name="Pradhan Mantri Gram Sadak Yojana"
        type="PMGSY" // You can keep this consistent or adjust if necessary
      />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
         <Carousel images={images}/>

          {/* You can add the same Carousel if necessary */}
          <div className="image-scroll-container">
            {/* Add your image scroll content here, if needed */}
          </div>

          <Section id="details" title="Details" content="PMGSY aims to improve rural road connectivity across India, primarily targeting unconnected villages and remote areas. Launched in 2000 by the Ministry of Rural Development, this initiative addresses the lack of basic road infrastructure in rural areas." />
          
          <Section id="benefits" title="Benefits" content={
            <ul>
              <li>Ensures all-weather connectivity to unconnected rural areas</li>
              <li>Improves accessibility to essential services like healthcare, education, and markets.</li>
              <li>Stimulates local economic development by connecting farmers and rural industries to broader markets.</li>
            </ul>
          } />

          <Section id="eligibility" title="Eligibility" content={
            <ul>
              <li>Unconnected habitations in rural areas with populations of 500+ in plains and 250+ in hilly and desert areas.</li>
              <li>State governments submit eligible habitations based on rural area needs.</li>
            </ul>
          } />

          <Section id="application-process" title="Application Process" content={
            <ul>
              <li>Identification and Proposal: Local authorities identify eligible areas needing road connectivity.</li>
              <li>Submission: Proposals are submitted to the Ministry of Rural Development.</li>
              <li>Approval and Funding: Approved projects receive funding from the central government.</li>
              <li>Execution: State and local government bodies oversee construction and maintenance.</li>
            </ul>
          } />

          <Section id="document-requried" title="Document Required" content={
            <ul>
              <li>Location and population data of habitations.</li>
              <li>Local government documentation for road planning.</li>
              <li>Environmental clearance documents where necessary.</li>
              <li>Budget and project execution plans.</li>
            </ul>
          } />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Sadak;
