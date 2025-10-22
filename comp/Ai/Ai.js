import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Ai() {
  const images = [
    "https://media.licdn.com/dms/image/v2/D4D12AQFYpQN3l1tQPg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1691133904150?e=2147483647&v=beta&t=kkxJWMQIx0B7dgitwaHNdV66huDNv9eoddaPR0wDaRY"
  ];

  return (
    <div className="pmjdy-container">
      {/* Navbar */}
      <Navbar2 name="National AI Portal" className="pmjdy-navbar" />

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
            content="The National AI Portal, launched by the Government of India, aims to foster AI research, development, and collaboration. It serves as a resource hub for AI enthusiasts, researchers, and industry leaders to promote AI innovation, research, and partnerships between academia and industry."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul className="pmjdy-list">
                <li>Acts as a knowledge-sharing platform for AI research, innovation, and advancements.</li>
                <li>Encourages collaboration between academia, industry, and government on AI projects.</li>
                <li>Provides resources and guidance for skill development in AI technologies.</li>
                <li>Supports AI startups and projects through funding opportunities and networking.</li>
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
                <li>Open to students, researchers, industry professionals, and startups with an interest in AI.</li>
                <li>Specific funding programs and collaboration opportunities may have additional eligibility requirements.</li>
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
                <li>Account Registration: Register an account on the National AI Portal.</li>
                <li>Access Resources: Browse available resources, including publications, courses, and project collaboration opportunities.</li>
                <li>Apply for Funding/Partnerships: Eligible entities can apply for research funding or partnership opportunities directly through the portal.</li>
                <li>Participation and Updates: Stay updated on AI news, events, and opportunities through regular portal visits.</li>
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
                <li>Identification documents (Aadhaar, educational ID, etc.) for students and professionals.</li>
                <li>Business registration documents for startups applying for AI funding.</li>
                <li>Research proposals or project outlines for research collaboration.</li>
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

export default Ai;
