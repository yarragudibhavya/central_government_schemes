// Soil.js
import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Soil() {
  const images = [
    "https://www.india.gov.in/sites/upload_files/npi/files/spotlights/soil-health-card-inner.jpg",
    "https://launchpadeducation.in/wp-content/uploads/2024/08/Blog-Pictures-2-1-1.png"
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 name="Soil Health Card Scheme" type="SHC"/>
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          

          {/* Image Scroll Section */}
          <Carousel images={images} />

          {/* Section: Details */}
          <Section 
            id="details"
            title="Details"
            content="The Soil Health Card Scheme is a Government of India initiative launched in 2015 to help farmers understand the health and quality of their soil. The scheme provides farmers with Soil Health Cards, which offer insights into soil nutrient content and recommendations for nutrient management, enabling better crop yields and reducing overuse of fertilizers."
          />

          {/* Section: Benefits */}
          <Section 
            id="benefits"
            title="Benefits"
            content={
              <>
                <ul>
                  <li>Improved Crop Productivity: By understanding soil health, farmers can tailor fertilizer use to meet the exact nutrient needs of the soil, leading to better crop yields.</li>
                  <li>Reduced Input Costs: The scheme helps farmers reduce excessive fertilizer use, thus lowering costs and enhancing profitability.</li>
                  <li>Enhanced Soil Fertility: By recommending nutrient management practices, the SHC helps in the long-term maintenance of soil health and fertility.</li>
                  <li>Environmental Benefits: Reduced use of chemical fertilizers helps minimize environmental pollution and improves the ecological balance in farming areas.</li>
                </ul>
                <p>Who can Benefit..?</p>
                <ul>
                  <li>All Farmers in India: The scheme is designed to benefit all farmers, including smallholders and marginal farmers across the country.</li>
                  <li>Soil Testing Laboratories: Laboratories and service providers involved in soil health assessment also benefit through enhanced activity and government support.</li>
                </ul>
              </>
            }
          />

          {/* Section: Eligibility */}
          <Section 
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>All farmers in India, regardless of farm size, crop type, or location, are eligible to benefit from the Soil Health Card Scheme. There are no specific restrictions or criteria that limit eligibility.</li>
              </ul>
            }
          />

          {/* Section: Application Process */}
          <Section 
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Soil Sample Collection: Authorized personnel collect soil samples from the farmer’s land. Samples are taken following a grid-based approach (10-hectare grids for rainfed areas, 2.5-hectare grids for irrigated areas).</li>
                <li>Soil Testing: The samples are sent to government-authorized soil testing labs where they are analyzed for key parameters such as pH, organic carbon, nitrogen, phosphorus, and potassium levels.</li>
                <li>Soil Health Card Generation: Based on the test results, a Soil Health Card is generated, which includes information on soil nutrient status and recommended doses of fertilizers and soil amendments.</li>
                <li>Distribution: The Soil Health Card is given to farmers, either physically or digitally. They can also check the status of their Soil Health Card on the SHC portal.</li>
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

export default Soil;
