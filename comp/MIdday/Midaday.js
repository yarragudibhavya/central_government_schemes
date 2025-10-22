import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';


function Midday() {
  return (
    <div className="App">
      <Navbar2 name="Educational" />
      <div className="">
        <Sidebar />
        <div className="content">
          <div className="header">
            <h2>Mid-Day Meal Scheme: Nutritious Support for Children</h2>
          </div>

          <div className="image-scroll-container">
            <div className="image-scroll-wrapper">
              <img src="https://th.bing.com/th/id/OIP.WW9c3osgmeC3lnFiBDLefAHaEX?rs=1&pid=ImgDetMain" alt="Image 1" />
              <img src="https://www.digitalindiagov.in/wp-content/uploads/2023/12/image-46-1024x533.jpg" alt="Image 2" />
              <img src="https://img.freepik.com/premium-photo/volunteer-organization-conducting-skillbuilding-workshop-empower-vulnerable-individuals_890802-1532.jpg" alt="Image 4" />
            </div>
          </div>

          <Section id="details" title="Details" content="To promote entrepreneurship by providing easy access to finance for women, SC, and ST entrepreneurs." />
          <Section id="benefits" title="Benefits" content={
            <>
              <ul>
                <li>Financial Assistance: Access to up to ₹1 crore in loans at a subsidized interest rate (the exact interest rate is determined by the financial institution but is generally lower than market rates).</li>
                <li>Easy Access to Credit: Loans are provided without the requirement of collateral or third-party guarantees for loans up to ₹10 lakh.</li>
                <li>Empowerment of Women and Marginalized Communities: Focus on enabling women, SC, and ST entrepreneurs to contribute to India's economic growth.</li>
                <li>Training & Guidance: Along with the loan, various initiatives are available to help new entrepreneurs with training, capacity building, and mentorship.</li>
              </ul>
              <p>Who can Benefit..?</p>
              <ul>
                <li>Women Entrepreneurs: Any woman above the age of 18 years can apply for a loan under this scheme, provided she is starting a new business (greenfield project).</li>
                <li>Scheduled Tribes (ST) Entrepreneurs: ST entrepreneurs can access financial assistance that may otherwise be difficult to obtain from conventional lending institutions due to lack of collateral, credit history, or financial awareness.</li>
                <li>First-Generation Entrepreneurs: The scheme is primarily targeted at first-generation entrepreneurs (those starting a business for the first time) from the above-mentioned categories.</li>
                <li>Businesses in Specific Sectors: Manufacturing,Services,Trading</li>
              </ul>
            </>
          } />
          <Section id="eligibility" title="Eligibility" content={
            <ul>
              <li>Age Limit: The individual should be at least 18 years of age.</li>
              <li>New Business: The business must be a greenfield project, i.e., it must be a new venture or an expansion of an existing one that will result in new jobs, products, or services.</li>
            </ul>
          } />
          <Section id="application-process" title="Application Process" content={
            <ul>
              <li>Identify the Bank/Financial Institution: Applicants must approach any of the participating Scheduled Commercial Banks (SCBs), which are the primary lenders for this scheme.</li>
              <li>Business Plan Submission:Applicants must submit a business plan or project report detailing the nature of the business, financial projections, and how they plan to use the loan.The bank will assess the business viability, the entrepreneur’s background, and the project’s alignment with the scheme’s objectives.</li>
              <li>Loan Sanctioning:Once the application is assessed, the bank will sanction the loan. They will also provide details on the repayment schedule, interest rates, and any other terms and conditions.</li>
              <li>Loan Disbursement:After completing all the formalities and submitting the required documents, the bank will disburse the loan amount.</li>
            </ul>
          } />
          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Midday;