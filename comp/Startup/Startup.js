import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Startup() {
  const images = [

    "https://d1whtlypfis84e.cloudfront.net/guides/wp-content/uploads/2019/01/15125523/startup-india-scheme-1024x570.jpg"
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 
        name="Startup India" 
        type="Startup" 
      />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          <Carousel images={images} />

          <Section 
            id="details" 
            title="Details" 
            content="Startup India Scheme is an initiative by the Government of India to promote and support innovation and entrepreneurship across the country. It aims to provide a conducive environment for new businesses, startups, and entrepreneurs by offering financial, regulatory, and mentorship support. The scheme aims to: 
            • Encourage the creation of innovative startups. 
            • Provide support to new businesses and entrepreneurs in terms of financial assistance and mentoring. 
            • Foster an ecosystem conducive to the growth of startups."
          />

          <Section 
            id="benefits" 
            title="Benefits" 
            content={
              <ul>
                <li>1. <strong>Tax Benefits:</strong>
                  <ol>
                    <li>Tax Exemption for 3 Years: Eligible startups are provided with a 3-year tax exemption on their profits for the first three years.</li>
                    <li>Exemption from Capital Gains Tax: Startups investing in another startup can be exempt from capital gains tax.</li>
                  </ol>
                </li>
                <li>2. <strong>Funding and Financial Assistance:</strong>
                  <ol>
                    <li>The scheme offers various funding opportunities, including access to a ₹10,000 crore fund-of-funds managed by the government.</li>
                    <li>Facilitation for easier access to loans and venture capital.</li>
                  </ol>
                </li>
                <li>3. <strong>Intellectual Property (IP) Rights Support:</strong>
                  <ol>
                    <li>Assistance in applying for patents and trademarks with a reduced cost.</li>
                    <li>80% rebate on patent filing fees and fast-tracking of patent examination.</li>
                  </ol>
                </li>
                <li>4. <strong>Simplified Regulatory Framework:</strong>
                  <ol>
                    <li>The process of doing business is simplified through easy regulations and policies.</li>
                    <li>An easier compliance system for businesses, including self-certification for labor and environmental laws.</li>
                  </ol>
                </li>
              </ul>
            } 
          />

          <Section 
            id="eligibility" 
            title="Eligibility" 
            content={
              <ul>
                <li>1. Entity Type: The business must be a private limited company, a limited liability partnership (LLP), or a partnership firm.</li>
                <li>2. Age of the Company: The startup should be incorporated or registered in India within the past 10 years.</li>
                <li>3. Annual Turnover: The annual turnover of the startup should not exceed ₹100 crore in any financial year since its incorporation.</li>
                <li>4. Innovation and Scalability: The startup should be working towards innovation, development, or improvement of products or processes and have the potential for scalability.</li>
                <li>5. Domicile Requirement: The startup must be based in India.</li>
              </ul>
            } 
          />

          <Section 
            id="application-process" 
            title="Application Process" 
            content={
              <ul>
                <li>1. Registration: Register your startup with the Startup India Portal at Startup India Portal.</li>
                <li>2. Self-Certification: During the registration process, the startup must self-certify that they comply with the eligibility criteria under the scheme.</li>
                <li>3. Document Submission: Upload the necessary documents like company incorporation certificate, business plan, and other relevant details.</li>
                <li>4. Approval Process: The application is reviewed by the relevant authorities, and approval is granted if all criteria are met.</li>
                <li>5. Recognition: Once approved, the startup gets recognized as a "Startup" under the Government of India’s scheme and can avail of the benefits offered.</li>
              </ul>
            } 
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Startup;
