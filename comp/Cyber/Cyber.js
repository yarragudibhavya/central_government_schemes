import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Cyber() {
  const images = [
    "https://believersias.com/wp-content/uploads/2024/06/current-affairs-8-scaled.jpg",
    "https://i.ytimg.com/vi/4ol_sLiGrIQ/maxresdefault.jpg",
    "https://vajiram-prod.s3.ap-south-1.amazonaws.com/What_is_Cyber_Surakshit_Bharat_Initiative_abf250d19d.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_D6vsPk3mPtXkhlvzaUdErK4s1nxjVdmU-A&s",
  ];

  return (
    <div className="pmjdy-container">
      {/* Navbar */}
      <Navbar2 name="Cyber Surakshit Bharat" className="pmjdy-navbar" />

      <div className="main-content">
        {/* Sidebar */}
        <Sidebar className="pmjdy-sidebar" />

        {/* Content Area */}
        <div className="content-area">
          {/* Header */}
         
          {/* Carousel */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="Cyber Surakshit Bharat is an initiative by the Ministry of Electronics and Information Technology (MeitY) to enhance cybersecurity awareness and preparedness among government officials. It focuses on creating a secure digital environment for critical infrastructure and government services by training officials in cybersecurity best practices and promoting collaboration in cybersecurity innovation."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul className="pmjdy-list">
                <li>Improves cybersecurity knowledge and response skills among government officials.</li>
                <li>Reduces risks of cyberattacks on government infrastructure, ensuring better data protection.</li>
                <li>Encourages collaboration in cybersecurity between public and private sectors.</li>
                <li>Supports a secure and resilient digital infrastructure for public services.</li>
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
                <li>Government officials, primarily those involved in IT and digital services.</li>
                <li>Officials from critical sectors such as finance, healthcare, and energy are given priority for training programs.</li>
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
                <li>Training Program Selection: Identify relevant cybersecurity training or awareness program provided under Cyber Surakshit Bharat.</li>
                <li>Registration: Eligible officials can register for programs via the official MeitY or Cyber Surakshit Bharat portal.</li>
                <li>Verification and Enrollment: Applications are verified, and officials are enrolled in the respective programs.</li>
                <li>Training and Certification: Approved participants receive training and may be awarded certifications upon completion.</li>
              </ul>
            }
            className="pmjdy-section"
          />

          {/* Document Required Section */}
          <Section
            id="document-required"
            title="Document Required"
            content={
              <ul className="pmjdy-list">
                <li>Government ID or employment verification.</li>
                <li>Proof of role or department involved in digital services.</li>
                <li>Application form or program-specific registration details.</li>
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

export default Cyber;
