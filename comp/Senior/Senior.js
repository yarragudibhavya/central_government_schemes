import React from 'react';
import Navbar2 from '../Navbar';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';

function Senior() {
  return (
    <div className="App">
      <Navbar2 name={"oldage"} />
      <div className="container">
        <Sidebar />
        <div className="content">
          <div className="header">
            <h2>Senior Citizen Health Insurance Scheme</h2>
          </div>

          <div className="image-scroll-container">
            <div className="image-scroll-wrapper">
              <img src="https://th.bing.com/th/id/OIP.7J8B0tzchN4DVQtgCi6iLQHaFI?w=230&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Image 1" />
              <img src='https://th.bing.com/th/id/OIP.GJh05QJujtn9ocvuAVuNWQHaFj?w=215&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7' alt="image 2"/>
              <img src="https://th.bing.com/th/id/OIP.7J8B0tzchN4DVQtgCi6iLQHaFI?w=230&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Image 2" />
              <img src="https://www.insuranceindiaa.in/wp-content/uploads/2023/03/Senior-Citizen-Scheme.png" alt="Image 4" />
              <img src='https://i.pinimg.com/originals/e3/02/e7/e302e7ea4bfd3fa1a25decc7224d7f30.jpg' alt="image 5"/>


              <img src="https://th.bing.com/th/id/OIP.7J8B0tzchN4DVQtgCi6iLQHaFI?w=230&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Image 1" />
              <img src='https://th.bing.com/th/id/OIP.GJh05QJujtn9ocvuAVuNWQHaFj?w=215&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7' alt="image 2"/>
              <img src="https://th.bing.com/th/id/OIP.7J8B0tzchN4DVQtgCi6iLQHaFI?w=230&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Image 2" />
              <img src="https://www.insuranceindiaa.in/wp-content/uploads/2023/03/Senior-Citizen-Scheme.png" alt="Image 4" />
              <img src='https://i.pinimg.com/originals/e3/02/e7/e302e7ea4bfd3fa1a25decc7224d7f30.jpg' alt="image 5"/>
            </div>
          </div>

          <Section id="details" title="Details" content="The Senior Citizen Health Insurance Scheme is a type of health insurance plan designed specifically for older adults in India, typically covering individuals aged 60 and above. This scheme aims to provide financial protection against rising medical expenses, covering various healthcare needs that become more prevalent with age. " />
          <Section id="benefits" title="Benefits" content={
            <>
              <ul>
                <li>	Hospitalization Expenses: Covers costs related to hospitalization, including room rent, ICU charges, doctor’s fees, and medication.
</li>

                <li>	Daycare Procedures: Many policies cover daycare treatments, where hospitalization is less than 24 hours due to technological advancements (e.g., cataract surgery).

</li>
                <li>	Cashless Treatment: Offers cashless hospitalization at network hospitals, where the insurer directly pays the hospital, reducing out-of-pocket expenses.
                </li>
                <li>	Annual Health Check-Ups: Many policies offer free health check-ups annually, even if no claims are made.
                </li>
              </ul>
              
            </>
          } />
          <Section id="eligibility" title="Eligibility" content={
            <ul>
              <li>Age Limit: Most plans start eligibility at 60 years, though some insurers cover people from 45 or 50 years for senior-oriented policies.

</li>
              <li>	Medical Screening: Some policies may require a medical screening to assess the health condition of the applicant before approval.
              </li>
              <li>
              Residency: Must be a resident of India.
              </li>
            </ul>
          } />
          <Section id="application-process" title="Application Process" content={
            <ul>
            <li>1.Research and Comparison: Compare different senior citizen health insurance policies from various insurers, considering premiums, coverage limits, exclusions, and benefits.
</li>
<li>2.Choose the Insurer: Select a reputable insurer and preferred policy based on the comparison.</li>
<li>3.Visit the insurer’s branch, complete the application form, and submit necessary documents along with the payment.</li>
<li>4.Approval and Policy Issuance: After the insurer’s evaluation and approval, the policy document will be issued. For online applications, documents are often sent digitally, while offline applications receive hard copies.</li>

              
            </ul>
          } />
          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Senior;