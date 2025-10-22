// PMJJBY.js
import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function PMJJBY() {

  const images = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb9eT1rpNN2BAMWExq75NaY1V12F9eS_gw0A&s",
    //"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCV1zGIyB_bqRQPheJKp5OI6eSHwkMS6RnjA&s",
    "https://images.bhaskarassets.com/web2images/521/2021/06/28/1622118691_1624859464.jpg",
    "https://taazainfo.com/wp-content/uploads/2024/06/Pradhan-Mantri-Jeevan-Jyoti-Bima-Yojana-860x482.jpg",
  ];

  return (
    <div className="pmjjby-container">
      <Navbar2 name="Pradhan Mantri Jeevan Jyoti Bima Yojana" type="PMJJBY" />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          {/* Carousel Section */}
          <Carousel images={images} />

          {/* Sections for PMJJBY details */}
          <Section
            id="details"
            title="Details"
            content="PMJJBY is a life insurance scheme under the Government of India that offers affordable life insurance to people in the economically weaker sections of society. It provides a financial safety net to families in the event of the insured person’s death."
          />

          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul>
                <li>Life Insurance Coverage: Rs. 2 lakhs to the nominee in case of the insured’s death.</li>
                <li>Affordable Premium: The annual premium is Rs. 436, auto-debited from the savings account.</li>
                <li>Easy Enrollment: Enrollment through participating banks and post offices with minimal documentation.</li>
              </ul>
            }
          />

          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Indian citizen.</li>
                <li>Age between 18 to 50 years.</li>
                <li>Must have a savings bank account linked with Aadhaar.</li>
              </ul>
            }
          />

          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Visit a participating bank or post office that offers PMJJBY.</li>
                <li>Fill out the application form and provide KYC documents (Aadhaar, PAN, etc.).</li>
                <li>Authorize auto-debit of Rs. 436 annual premium from the linked savings account.</li>
                <li>Receive confirmation of enrollment and policy details.</li>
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

export default PMJJBY;
