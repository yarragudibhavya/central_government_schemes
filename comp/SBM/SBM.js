import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function SBM() {
  const images = [
    "https://th.bing.com/th/id/OIP.5i93_mRnb-y4-sYJ7tGIwQHaF3?rs=1&pid=ImgDetMain",
    "https://th.bing.com/th/id/R.1a76e04220290dd16cd217c222c86420?rik=JCa57vqCg2tvsQ&riu=http%3a%2f%2fwww.youngisthan.in%2fwp-content%2fuploads%2f2015%2f12%2ffeature-swach-bharat.jpg&ehk=Braz%2fK0GpXTTqvm7Ob2vSXroyKgntOQqkD4BYWf8nvk%3d&risl=&pid=ImgRaw&r=0",
    "https://th.bing.com/th/id/OIP.R0ZdpC35aHNNorIn07ZciQHaEu?rs=1&pid=ImgDetMain",
    "https://th.bing.com/th/id/OIP.jrL61FEd05jlawiLXA2k9QHaE7?rs=1&pid=ImgDetMain",
    "https://img.etimg.com/thumb/msid-101617022,width-1070,height-580,imgsize-106622,overlay-economictimes/photo.jpg",
  ];

  return (
    <div className="pmjdy-container">
      {/* Navbar */}
      <Navbar2 name={"Swachh Bharat Mission"} className="pmjdy-navbar" />

      <div className="main-content">
        {/* Sidebar */}
        <Sidebar className="pmjdy-sidebar" />

        {/* Content Area */}
        <div className="content-area">
          {/* Carousel */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="The Swachh Bharat Mission (SBM) is a flagship cleanliness initiative launched by the Government of India on October 2, 2014, by Prime Minister Narendra Modi. The mission aims to achieve a Clean India by eliminating open defecation, promoting sanitation, and ensuring solid waste management."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul className="pmjdy-list">
                <li>Improved Public Health: Reduction in diseases caused by poor sanitation (e.g., diarrhea, cholera).</li>
                <li>Environmental Protection: Scientific waste management reduces pollution.</li>
                <li>Employment Generation: Job opportunities in waste management, construction, and maintenance.</li>
                <li>Empowered Communities: Encourages participation from all sections of society.</li>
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
                <li>SBM (Gramin): Rural households without access to toilets.</li>
                <li>SBM (Urban): Must be an Indian citizen.</li>
                <li>Community Participation: Open to anyone willing to support cleanliness initiatives (e.g., NGOs, schools, corporates).</li>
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
                <li>1. Visit the local Gram Panchayat or Urban Local Body (ULB) office.</li>
                <li>2. Fill the application form for a toilet subsidy under SBM.</li>
                <li>3. Provide required documents.</li>
                <li>4. Financial assistance of up to ₹12,000 for building toilets in rural areas.</li>
              </ul>
            }
            className="pmjdy-section"
          />

          {/* FAQ Section */}
          <FAQ className="pmjdy-faq" />
        </div>
      </div>
    </div>
  );
}

export default SBM;
