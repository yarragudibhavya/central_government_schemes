// Sikshya.js
import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel'; // Assuming you have a Carousel component

function Sikshya() {

  const images = [
    "https://pmyojanadaily.in/wp-content/uploads/2023/06/ssaa.png",
    "https://nationalskillsnetwork.in/wp-content/uploads/2018/07/Samagra-Shiksha-Integrated-Education-Scheme-600x287.png",
    "https://www.mapsofindia.com/ci-moi-images/my-india/2018/07/Samagra-Shiksha-Scheme-665x348.jpg"
    // Add more images as required
  ];

  return (
    <div className="sikshya-container">
      <Navbar2
       name=" Samagra Shiksha Abhiyan " 
       type="SSA"  />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          {/* Carousel for images */}
          <Carousel images={images} />

          {/* Sections for Sikshya scheme details */}
          <Section
            id="details"
            title="Details"
            content="The Samagra Shiksha Abhiyan (SSA) is an integrated scheme for school education, initiated by the Ministry of Education, Government of India, in 2018. It merges several previous education schemes (Sarva Shiksha Abhiyan, Rashtriya Madhyamik Shiksha Abhiyan, and Teacher Education) into one unified program. Its primary goal is to improve the quality of school education, ensure equitable access, and support the holistic development of students from pre-school to higher secondary levels."
          />

          <Section
            id="benefits"
            title="Benefits"
            content={
              <>
                <ul>
                  <li>Improved Infrastructure: Financial assistance for construction, maintenance, and betterment of school infrastructure.</li>
                  <li>Free and Compulsory Education: Supports Right to Education for children between 6 to 14 years.</li>
                  <li>Digital Education: ICT (Information and Communication Technology) labs, digital classrooms, and e-learning resources.</li>
                  <li>Vocational Training: Courses to equip students with market-relevant skills.</li>
                  <li>Special Support for CWSN (Children with Special Needs): Scholarships, assistive devices, and accessibility infrastructure for differently-abled students.</li>
                </ul>
                <p>Who can Benefit..?</p>
                <ul>
                  <li>Students from Pre-primary to Grade 12: Access to resources, scholarships, and improved learning facilities.</li>
                  <li>Teachers and Educational Staff: Training programs, skill development workshops, and performance-linked incentives.</li>
                  <li>Girl Children and Students with Special Needs: Focused schemes and facilities for girls and CWSN.</li>
                  <li>Educational Institutions: Grants and funding for infrastructure and resource enhancement.</li>
                </ul>
              </>
            }
          />

          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>For Students: Any child within the age range of 6-18 years (Pre-primary to Grade 12) enrolled in a government or government-aided school can benefit.</li>
                <li>Special Provisions: Economically weaker sections, socially disadvantaged groups, girls, and children with special needs receive prioritized support.</li>
                <li>Teachers and Staff: Teachers of government and government-aided schools are eligible for training and incentives under SSA.</li>
              </ul>
            }
          />

          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>For Schools and Institutions: Schools can apply for grants and schemes by submitting proposals through district and state education departments.</li>
                <li>For Students: Eligible students are generally registered automatically through their respective schools. For specific scholarships or programs (like CWSN scholarships), schools may guide parents and students through a separate application process.</li>
                <li>Teacher Training and Development: Government and government-aided school teachers are automatically considered for SSA training programs.</li>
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

export default Sikshya;
