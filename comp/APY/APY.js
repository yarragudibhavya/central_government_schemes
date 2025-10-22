import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function APY() {
  const images = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWY_uCNsRBgJSCq0DpGRFdis7JKzpClrd8hg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQDe3tOm3f13qOovvTX3GivN0Lqph9NR-8GTdz6FA4F8oOy1urge1O6B3QnqWhI4B9JGo&usqp=CAU",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoCw8wDS0BP5bG1_5PKJOFyry4sRXHzmuhJw&s"
  ];

  return (
    <div className="apy-container">
      <Navbar2 
        name="Atal Pension Yojana" 
        type="APY" 
      />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          
          {/* Carousel for Images */}
          <Carousel images={images} />

          {/* Sections for Details, Benefits, Eligibility, and Application Process */}
          <Section id="details" title="Details" content="Atal Pension Yojana (APY): Aimed at unorganized sector workers, APY is a pension scheme that ensures social security for individuals in their old age by offering a fixed monthly pension after the age of 60. This initiative encourages workers from unorganized sectors to voluntarily save for their retirement." />

          <Section id="benefits" title="Benefits" content={
            <ul>
              <li>Guaranteed Pension: Receive a fixed monthly pension of Rs. 1,000, Rs. 2,000, Rs. 3,000, Rs. 4,000, or Rs. 5,000, depending on the contribution.</li>
              <li>Government Contribution: The government contributes 50% of the total contribution or Rs. 1,000 per annum (whichever is lower) for eligible subscribers who join early.</li>
              <li>Nomination Facility: Subscribers can nominate a beneficiary, ensuring financial security for family members.</li>
              <li>Flexibility: Contributions can be made monthly, quarterly, or half-yearly based on the subscriber’s choice.</li>
            </ul>
          } />

          <Section id="eligibility" title="Eligibility" content={
            <ul>
              <li>Must be an Indian citizen.</li>
              <li>Age must be between 18 and 40 years.</li>
              <li>Should have a valid bank account linked with Aadhaar.</li>
            </ul>
          } />

          <Section id="application-process" title="Application Process" content={
            <ul>
              <li>Visit your bank or post office branch offering the APY scheme.</li>
              <li>Complete the APY registration form.</li>
              <li>Provide necessary KYC documents (e.g., Aadhaar card, PAN card).</li>
              <li>Choose the desired pension amount (ranging from Rs. 1,000 to Rs. 5,000) and authorize auto-debit from your savings account for monthly contributions.</li>
            </ul>
          } />
          
          {/* FAQ Section */}
          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default APY;
