import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function JJM() {
  const images = [
    "https://th.bing.com/th/id/OIP.rlKg37N0yIWMXysTTTbwSwHaEE?rs=1&pid=ImgDetMain", // Example Image 1
    "https://i.ytimg.com/vi/XVAUEj1JxNc/maxresdefault.jpg", // Example Image 2
    "https://i.ytimg.com/vi/l6OJcF_a1zg/maxresdefault.jpg", // Example Image 3
    "https://yuvamitra.org/wp-content/uploads/2023/09/JJM-COVER-jpg.webp", // Example Image 4
    "https://www.dailypioneer.com/uploads/2024/story/images/big/jal-jeevan-mission-triumph-in-contaminated-habitats-2024-02-09.jpg", // Example Image 5
  ];

  return (
    <div className="pmjdy-container">
     <Navbar2 
        name="Jal Jeevan Mission" 
        type="JJM" 
      />

      <div className="main-content">
        <Sidebar className="pmjdy-sidebar" />

        <div className="content-area">
          {/* Carousel Component */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="The Jal Jeevan Mission (JJM) is a flagship program launched by the Government of India in August 2019 under the Ministry of Jal Shakti. Its primary objective is to provide functional household tap connections (FHTC) with safe and adequate drinking water to every rural household by 2024."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul className="pmjdy-list">
                <li>Improved Quality of Life: Ensures safe and adequate drinking water at the doorstep, reducing waterborne diseases.</li>
                <li>Empowerment of Women: Reduces the burden of fetching water, allowing more time for education and income-generating activities.</li>
                <li>Water Conservation: Promotes sustainable water resource management.</li>
                <li>Improved Health: Reduction in diseases caused by contaminated water.</li>
                <li>Community Development: Encourages villages to take responsibility for managing and maintaining water supply systems.</li>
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
                <li>Rural Households: Households currently dependent on wells, handpumps, or community taps are eligible.</li>
                <li>Community Participation: Villages must form Village Water and Sanitation Committees (VWSC) or equivalent for implementation and management.</li>
                <li>Priority Groups: Households in drought-prone and water-scarce regions.</li>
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
                <li>1. Villages identify households without functional tap connections.</li>
                <li>2. Eligible households are included in the Village Action Plan (VAP) and registered for tap water connections.</li>
                <li>3. The implementation is overseen by the Panchayati Raj Institutions (PRIs) and supported by the government.</li>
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

export default JJM;
