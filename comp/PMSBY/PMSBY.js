// PMSBY.js
import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function PMSBY() {

  const images = [
    "https://www.jansatta.com/wp-content/uploads/2021/12/Pradhan-Mantri-Suraksha-Bima-Yojana-.jpg?w=440",
    "https://www.pw.live/exams/wp-content/uploads/2023/11/Government-Schemes-2023-96.png",
    "https://hubthreads.com/wp-content/uploads/2024/02/Pradhan-Mantri-Suraksha-Bima-Yojana-860x484.webp"
  ];

  return (
    <div className="pmsby-container">
      <Navbar2 name="Pradhan Mantri Suraksha Bima Yojana" type="PMSBY" />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          {/* Carousel Section */}
          <Carousel images={images} />

          {/* Sections for PMSBY details */}
          <Section
            id="details"
            title="Details"
            content="The Pradhan Mantri Suraksha Bima Yojana (PMSBY) is an accident insurance scheme aimed at providing affordable insurance coverage to individuals, especially benefiting those from the economically weaker sections of society."
          />

          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul>
                <li>Accidental Insurance Cover: Offers Rs. 2 lakhs for accidental death and full disability, and Rs. 1 lakh for partial disability.</li>
                <li>Low Premium: Annual premium of Rs. 20, auto-debited from the account.</li>
                <li>Comprehensive Coverage: Covers accidental death and disability resulting from an accident.</li>
              </ul>
            }
          />

          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Must be an Indian citizen.</li>
                <li>Age between 18 and 70 years.</li>
                <li>Must have a savings bank account.</li>
              </ul>
            }
          />

          <Section
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Visit a participating bank or insurance provider.</li>
                <li>Complete the PMSBY enrollment form.</li>
                <li>Authorize auto-debit of the premium from your bank account.</li>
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

export default PMSBY;
