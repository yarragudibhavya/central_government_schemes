import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function MNGER() {
  const images = [
    "https://believersias.com/wp-content/uploads/2023/08/blog-04-4-scaled.jpg",
    "https://biharbhumilandrecord.com/wp-content/uploads/2024/07/National-Rural-Employment-Guarantee-Act-MGNREGA.webp"
    // Add more image URLs if needed
  ];

  return (
    <div className="mnger-container">
      {/* Pass 'name' and 'type' to Navbar2 */}
      <Navbar2 name="Mahatma Gandhi National Rural Employment Guarantee Act" type="MGNREGA" />

      <div className="main-content">
        <Sidebar />
        <div className="content-area">

          {/* Image Carousel */}
          <Carousel images={images} />

          <Section 
            id="details"
            title="Details"
            content="Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) is a government initiative aimed at providing employment and improving rural infrastructure. Launched in 2005, the program guarantees 100 days of paid work per year to every rural household that demands employment, with a focus on creating durable assets for rural development."
          />

          <Section 
            id="benefits"
            title="Benefits"
            content={
              <>
                <ul>
                  <li>Livelihood Security: Provides a financial safety net for rural families by ensuring employment.</li>
                  <li>Rural Development: Focuses on developing infrastructure like roads, ponds, and wells, improving the quality of life in rural areas.</li>
                  <li>Empowerment of Women: A significant percentage of workers under MNREGA are women, leading to their economic empowerment.</li>
                  <li>Sustainability: Many projects under MNREGA contribute to sustainable development, such as water conservation and land restoration.</li>
                  <li>Local Resource Development: The work involves local communities and utilizes local resources, helping the local economy and employment generation.</li>
                </ul>
                <p>Who can Benefit?</p>
                <ul>
                  <li>Unemployed rural households seeking wage employment.</li>
                  <li>Women workers, as a significant portion of MNREGA workers are women, promoting gender equity.</li>
                  <li>Marginalized communities that may face difficulty in accessing other employment opportunities.</li>
                  <li>Local communities, benefiting from infrastructure development like roads, water conservation, and rural housing projects.</li>
                </ul>
              </>
            }
          />

          <Section 
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Household Eligibility: Any rural household, regardless of caste, creed, or gender, is eligible for employment under MNREGA, provided at least one adult member of the household is willing to work for unskilled manual labor.</li>
                <li>Age Group: Employment is available for all adult members (above 18 years) of the household.</li>
                <li>Work Willingness: The family must be ready to do unskilled manual work.</li>
              </ul>
            }
          />

          <Section 
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>
                  <strong>Registering a Household:</strong>
                  <br />
                  Step 1: A household must first register at the local Gram Panchayat (village council).
                  <br />
                  Step 2: Submit a request for employment at the Panchayat. The request can be made at any time during the year. Once the request is submitted, the government is required to provide employment within 15 days.
                  <br />
                  Step 3: A Job Card is issued by the Gram Panchayat to the household. This card includes details such as the household members, number of days worked, and wages paid.
                </li>
                <li>
                  <strong>Wage Payment:</strong>
                  <br />
                  Workers are paid based on the daily minimum wage rate decided by the state government.
                  <br />
                  Payments are made directly to the workers' bank or post office accounts.
                </li>
              </ul>
            }
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default MNGER;
