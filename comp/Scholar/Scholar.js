import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';

function Scholar() {
  return (
    <div className="scholar-container">
      {/* Pass 'name' and 'type' to Navbar2 */}
      <Navbar2 name="National Scholarship Portal" type="Scholarship Scheme" />

      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          {/* Optimized images with lazy loading */}
          <div className="image-scroll-container">
            <div className="image-scroll-wrapper">
              <img 
                src="https://i2.wp.com/meritbatch.com/wp-content/uploads/2021/06/National-Scholarship-Portal.png?resize=768%2C432&ssl=1" 
                alt="National Scholarship Portal"
                loading="lazy"
              />
              <img 
                src="https://buddy4study.s3.ap-southeast-1.amazonaws.com/blog/uploads/2020/09/26134341/NSP-e1629953681733-300x159.jpg" 
                alt="NSP Image"
                loading="lazy"
              />
              <img 
                src="https://th.bing.com/th/id/OIP.JQ14qtMv1NRW5eC_sh288AHaE8?w=720&h=480&rs=1&pid=ImgDetMain" 
                alt="NSP"
                loading="lazy"
              />
            </div>
          </div>

          <Section
            id="details"
            title="Details"
            content="The National Scholarship Portal (NSP) is a one-stop digital platform by the Government of India, facilitating a variety of scholarships offered by central, state governments, and various government agencies for students across the country. NSP aims to streamline the scholarship application process, making it easier for students to apply for, monitor, and receive scholarships."
          />

          <Section
            id="benefits"
            title="Benefits"
            content={
              <>
                <ul>
                  <li>Easy Access to Multiple Scholarships: Students can browse, apply for, and track multiple scholarships in one place.</li>
                  <li>Minimized Fraud: Digital verification and DBT ensure that only genuine applicants receive scholarships.</li>
                  <li>Timely Distribution of Scholarships: Standardized procedures and DBT result in timely disbursement of scholarships.</li>
                  <li>Increased Transparency: The platform allows students to track the status of their applications in real-time.</li>
                </ul>
                <p>Who can Benefit..?</p>
                <ul>
                  <li>Students from Economically Weaker Sections: Scholarships are available for students from financially challenged backgrounds.</li>
                  <li>Minority Groups: Specific scholarships target students from minority communities like SC, ST, OBC, and economically weaker sections of society.</li>
                  <li>Meritorious Students: Merit-based scholarships reward students with strong academic performance.</li>
                  <li>Differently-abled Students: Dedicated scholarships for students with disabilities to support their education.</li>
                </ul>
              </>
            }
          />

          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Educational Qualification: Scholarships are available for students from Class 1 up to Ph.D. level, with specific qualifications varying by scholarship.</li>
                <li>Income Criteria: Most scholarships have an annual family income limit, which varies based on the scholarship program. Generally, scholarships cater to students from low-income backgrounds.</li>
                <li>Category-Specific: Certain scholarships are restricted to specific categories (SC, ST, OBC, EWS, etc.), while others are open to all.</li>
                <li>Academic Performance: Some scholarships are merit-based and require a minimum grade or percentage.</li>
              </ul>
            }
          />

          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Step 1: Register on NSP: New users need to register on the NSP by providing personal details and generating a unique login ID and password.</li>
                <li>Step 2: Fill Out the Application Form: After registration, students log in, select the scholarship they want to apply for, and complete the application form with relevant details.</li>
                <li>Step 3: Upload Required Documents: Necessary documents like income certificate, domicile certificate, bank account details, mark sheets, and Aadhaar number are to be uploaded.</li>
                <li>Step 4: Verification and Sub: After completing the form, students should review and submit their applications for verification by the institution and state/nodal authorities.</li>
                <li>Step 5: Track Application Status: Students can track their scholarship application status through the portal until funds are disbursed.</li>
              </ul>
            }
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Scholar;
