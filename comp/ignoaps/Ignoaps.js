import React from 'react';
import Navbar2 from '../Navbar';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';


function Ignoaps() {
  return (
    <div className="App">
      <Navbar2 name={"oldage"} />
      <div className="container">
        <Sidebar />
        <div className="content">
          <div className="header">
            <h2>Indira Gandhi National Old Age Pension Scheme (IGNOAPS)</h2>
          </div>

          <div className="image-scroll-container">
            <div className="image-scroll-wrapper">
              <img src="https://th.bing.com/th/id/OIP.q6PAXP8j5rlAUOSqP72cBwHaDt?w=350&h=175&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Image 1" />
              <img src='https://th.bing.com/th/id/OIP.PARDwjqhU1MatYSWqSgPKAHaD4?w=339&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7' alt="image 2"/>
              <img src="https://th.bing.com/th/id/OIP.4vaTi6SYxY8Huhk7_H9KvgHaEO?w=89&h=90&c=1&rs=1&qlt=90&r=0&dpr=1.5&pid=InlineBlock" alt="Image 2" />
              <img src="https://th.bing.com/th/id/OIP.4kFtbEjPHKxk-HnifwZzzwHaD4?w=281&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Image 4" />
              <img src='https://th.bing.com/th/id/OIP.Ecf1h2GXGdFQp2E_ZuV8owAAAA?w=190&h=127&c=7&r=0&o=5&dpr=1.5&pid=1.7' alt="image 5"/>


              <img src="https://th.bing.com/th/id/OIP.q6PAXP8j5rlAUOSqP72cBwHaDt?w=350&h=175&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Image 1" />
              <img src='https://th.bing.com/th/id/OIP.PARDwjqhU1MatYSWqSgPKAHaD4?w=339&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7' alt="image 2"/>
              <img src="https://th.bing.com/th/id/OIP.4vaTi6SYxY8Huhk7_H9KvgHaEO?w=89&h=90&c=1&rs=1&qlt=90&r=0&dpr=1.5&pid=InlineBlock" alt="Image 2" />
              <img src="https://th.bing.com/th/id/OIP.4kFtbEjPHKxk-HnifwZzzwHaD4?w=281&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Image 4" />
              <img src='https://th.bing.com/th/id/OIP.Ecf1h2GXGdFQp2E_ZuV8owAAAA?w=190&h=127&c=7&r=0&o=5&dpr=1.5&pid=1.7' alt="image 5"/>
            </div>
          </div>

          <Section id="details" title="Details" content="The Indira Gandhi National Old Age Pension Scheme (IGNOAPS) is a social assistance program launched by the Government of India as part of the National Social Assistance Programme (NSAP) in 2007. It aims to provide financial support to senior citizens, particularly those living below the poverty line (BPL)." />
          <Section id="benefits" title="Benefits" content={
            <>
              <ul>
                <li>	Ages 60–79: ₹200 per month from the central government, though many state governments add extra funds, which can raise the monthly amount.</li>

                <li>	Financial Security: Provides minimal financial support to help the elderly cover basic needs.
</li>
                <li>	Direct Bank Transfer: Pension amounts are generally transferred directly to the beneficiary's bank account, ensuring transparency and reducing fraud.</li>
                <li>State Contributions: Some states increase the pension amount based on their budget, thus improving the support provided to elderly beneficiaries.
                </li>
                <li>Secutity:Provide social security to older persons who lack sufficient means of livelihood.</li>
              </ul>
              
            </>
          } />
          <Section id="eligibility" title="Eligibility" content={
            <ul>
              <li>	Age Requirements: Minimum age of 60 years for eligibility.</li>
              

              <li>	Economic Status: The applicant must be from a Below Poverty Line (BPL) household as identified by the government.</li>
              <li>
              Residency: Must be a resident of India.
              </li>
            </ul>
          } />
          <Section id="application-process" title="Application Process" content={
            <ul>
            <li>1.	Visit the local Gram Panchayat or Municipal office to obtain the application form.</li>
<li>2.	Complete the form and attach required documents, including age proof, BPL certificate, and bank account details.</li>
<li>3.	Submit the form to the concerned office, which will verify eligibility and approve the application if eligible.</li>


              
            </ul>
          } />
          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Ignoaps;