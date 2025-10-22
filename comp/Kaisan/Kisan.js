import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';


function Kisan() {
  return (
    <div className="">
      <Navbar2 />
      <div className="">
        <Sidebar />
        <div className="content">
          <div className="header">
            <h2>Pradhan Mantri Kisan Samman Nidhi</h2>
          </div>

          <div className="image-scroll-container">
            <div className="image-scroll-wrapper">
              <img src="https://plantix.net/en/assets/blog/blog-content/2021-09-20/pm-kisan.jpg" alt="Image 1" />
              <img src="https://taxguru.in/wp-content/uploads/2021/12/Pradhan-Mantri-Kisan-Samman-Nidhi-Scheme.jpg" alt="Image 2" />
              <img src="https://telugu-cdn.b-cdn.net/media/xxxn3cei/how-to-aplly-for-pm-kishan-scheme.jpg" alt="Image 4" />
            </div>
          </div>

          <Section id="details" title="Details" content="PM-KISAN aims to provide income support to small and marginal farmers to help them cover the costs of farming and to improve their overall livelihood. The scheme provides direct financial assistance to farmers for purchasing inputs like seeds, fertilizers, and equipment." />
          <Section id="benefits" title="Benefits" content={
            <>
              <ul>
                <li>Direct Financial Support:Farmers receive ₹6,000 per year in three equal installments, directly in their bank accounts.</li>
                <li>Improved Livelihood:The support helps small and marginal farmers meet their farming expenses and improve their overall livelihood by reducing their dependency on loans or external sources of funding.</li>
                <li>Ease of Financial Transactions:The funds are transferred via Direct Benefit Transfer (DBT), ensuring transparency and reducing middlemen or delays in fund disbursement.</li>
                <li>Inclusive Support:The scheme covers small and marginal farmers, making them eligible for government assistance that promotes agricultural productivity.</li>
              </ul>
              <p>Who can Benefit..?</p>
              <ul>
                <li>Small and Marginal Farmers:Farmers who own agricultural land up to 2 hectares (5 acres) are the main beneficiaries.</li>
                <li>Agricultural Laborers:While agricultural laborers are not directly eligible, farmers who employ laborers on their land can benefit indirectly through the increased farm income.</li>
                <li>Farmers with Registered Land Ownership:Only those farmers who are the official owners of agricultural land, as per land records in the state, can avail of the scheme.</li>
              </ul>
            </>
          } />
          <Section id="eligibility" title="Eligibility" content={
            <ul>
              <li>Small and Marginal Farmers: Farmers who own up to 2 hectares (5 acres) of agricultural land are eligible to receive financial assistance under the scheme.</li>
              <li>Eligible Farmer Categories:The scheme is available to all farmers, regardless of their caste, religion, or gender, as long as they own less than 2 hectares of agricultural land.</li>
            </ul>
          } />
          <Section id="application-process" title="Application Process" content={
            <ul>
              <li>Self-Registration via Online Portal:
Step 1: Visit the official PM-KISAN portal at https://pmkisan.gov.in.
Step 2: Click on the "Farmers Corner" and then select "New Farmer Registration".
Step 3: Provide your Aadhaar details, bank account information, and landholding information.
Step 4: Submit your application and wait for verification by the concerned authorities..</li>
              
            </ul>
          } />
          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Kisan;