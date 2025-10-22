import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Digital() {
  const images = [
    "https://nextr.in/blog/wp-content/uploads/2023/08/Digital-India-1.jpg"
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 
        name="Digital India Initiative" 
        type="Digital" 
      />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          <Carousel images={images} />

          <Section 
            id="details" 
            title="Details" 
            content="The Digital India Initiative is a flagship program launched by the Government of India to transform India into a digitally empowered society and knowledge economy. It aims to improve digital infrastructure, digital literacy, and access to e-governance services for citizens." 
          />

          <Section 
            id="benefits" 
            title="Benefits" 
            content={
              <ul>
                <li>Increases accessibility to digital services like e-health, e-education, and e-governance for citizens.</li>
                <li>Enhances transparency in government processes and enables efficient service delivery.</li>
                <li>Promotes digital literacy, particularly in rural and remote areas, fostering inclusive growth.</li>
                <li>Encourages economic growth through job creation in the IT and digital sectors.</li>
              </ul>
            } 
          />

          <Section 
            id="eligibility" 
            title="Eligibility" 
            content={
              <ul>
                <li>Open to Indian citizens, businesses, educational institutions, and government bodies.</li>
                <li>Various components of the initiative, like digital literacy programs, target rural and underserved communities.</li>
              </ul>
            } 
          />

          <Section 
            id="application-process" 
            title="Application Process" 
            content={
              <ul>
                <li>Identification of Program: Choose the appropriate program, such as Digital Literacy, e-Governance, or digital payment infrastructure.</li>
                <li>Apply Online: Most applications for digital literacy programs and access to e-governance services can be completed online through the Digital India website.</li>
                <li>Assessment and Approval: Applications are verified for eligibility, and access is granted or training is provided as needed.</li>
                <li>Implementation and Monitoring: Approved applicants undergo training or receive digital infrastructure benefits, which are periodically monitored.</li>
              </ul>
            } 
          />

          <Section 
            id="document-required" 
            title="Documents Required" 
            content={
              <ul>
                <li>Proof of identity (Aadhaar card, voter ID, etc.).</li>
                <li>Proof of residence for rural digital access.</li>
                <li>Project or institutional documents for educational institutions and businesses applying for specific programs.</li>
              </ul>
            } 
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Digital;
