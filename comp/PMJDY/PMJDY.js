// PMJDY.js
import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import './PMJDY.css';
import Carousel from '../../components/Carousel/Carousel';

function PMJDY() {

  const images = [
    "https://sujasbulletin.com/wp-content/uploads/2023/11/Pradhanmantri-Jan-Dhan-Yojana.webp" ,
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6NlTgHEgfqcHZWuGxyhaEBTaffUel_jq8dtUy8mkJ1wI0bxXQNUD-1UenSs54JZdL0tA&usqp=CAU",
    "https://st.adda247.com/https://currentaffairs.adda247.com/wp-content/uploads/multisite/sites/5/2021/12/22095232/gov-track3_2.png",
    // Add more image URLs here as needed
  ];

  return (
    <div className="pmjdy-container">
       <Navbar2 
        name="Pradhan Mantri Jan Dhan Yojana" 
        type="PMJDY" 
     
      />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
         
         <Carousel images={images}/>
          {/* <div className="image-scroll-container">
            <div className="image-scroll-wrapper">
              <img src="https://sujasbulletin.com/wp-content/uploads/2023/11/Pradhanmantri-Jan-Dhan-Yojana.webp" alt="PMJDY" />
              <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6NlTgHEgfqcHZWuGxyhaEBTaffUel_jq8dtUy8mkJ1wI0bxXQNUD-1UenSs54JZdL0tA&usqp=CAU' alt="PMJDY" />
              <img src="https://www.jansatta.com/wp-content/uploads/2020/03/pm-jan-dhan-yojana.jpg" alt="PMJDY" />
              <img src="https://st.adda247.com/https://currentaffairs.adda247.com/wp-content/uploads/multisite/sites/5/2021/12/22095232/gov-track3_2.png" alt="PMJDY" />
              <img src='https://th-i.thgim.com/public/migration_catalog/article11093868.ece/alternates/FREE_1200/29TH_MODI_PG1' alt="PMJDY" />
            </div>
          </div> */}

          <Section id="details" title="Details" content="Pradhan Mantri Jan Dhan Yojana (PMJDY): Launched with the objective of financial inclusion for all citizens, this scheme ensures that every household has access to basic banking facilities. It aims to provide universal access to banking services, including savings accounts, remittance, credit, insurance, and pension. PMJDY has significantly contributed to increasing the financial literacy of the population and boosting the use of formal financial channels." />
          <Section id="benefits" title="Benefits" content={
            <ul>
                <li>	Zero Balance Savings Account: The scheme allows individuals to open a basic savings bank account without any minimum balance requirement.</li>

                <li>	Accidental Insurance Cover: Provides an accidental insurance cover of Rs. 2 lakhs.
</li>
                <li>	Direct Benefit Transfer (DBT): Facilitates direct transfer of subsidies and benefits to beneficiaries’ bank accounts.</li>
                <li>Overdraft Facility: Eligible account holders can avail an overdraft facility of up to Rs. 10,000 after six months of satisfactory operation.
                </li>
                <li>	RuPay Debit Card: Account holders receive a RuPay debit card that comes with inbuilt accident insurance..</li>
              </ul>
              
          }/>
          <Section id="eligibility" title="Eligibility" content={
            <ul>
            <li>	Must be an Indian citizen.
</li>
            <li>	No minimum age is required, but minors can open an account with their guardian.</li>
            <li>
              Applicants need valid identity documents for KYC compliance.
            </li>
          </ul>
        } />
          <Section id="application-process" title="Application Process" content={ <ul>
            <li>1.	Visit any bank branch or Business Correspondent (Bank Mitra) outlet.</li>
<li>2.	Fill out the application form for a basic savings account under PMJDY.</li>
<li>3.	Provide necessary KYC documents (e.g., Aadhaar card, voter ID, passport).</li>
<li>4.	Submit the application and complete any verification processes required by the bank.</li>

              
            </ul>
          } />
         

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default PMJDY;
