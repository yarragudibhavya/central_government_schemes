import React from 'react';
import Navbar2 from '../Navbar';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';

function Varisthapension() {
  return (
    <div className="App">
            <Navbar2 name={"oldage"} />

      <div className="container">
        <Sidebar />
        <div className="content">
          <div className="header">
            <h2>Varishtha Pension Bima Yojana (VPBY)</h2>
          </div>

          <div className="image-scroll-container">
            <div className="image-scroll-wrapper">
              <img src="https://amkresourceinfo.com/wp-content/uploads/2020/11/photo_2020-11-21_17-51-33.jpg" alt="Image 1" />
              <img src='https://www.digitalindiagov.in/wp-content/uploads/2024/02/good3.jpg' alt="image 2"/>
              <img src="https://th.bing.com/th/id/OIP.3BAYZpaj4NZUWWckfRbbnAAAAA?w=225&h=169&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Image 2" />
              <img src="https://multiply.org.in/wp-content/uploads/2023/07/VPBY-e1689846649755.png" alt="Image 4" />
              <img src='https://th.bing.com/th/id/OIP.yhmxCx6IAbG1T-xxGP4vGAHaEM?rs=1&pid=ImgDetMain' alt="image 5"/>


              <img src="https://amkresourceinfo.com/wp-content/uploads/2020/11/photo_2020-11-21_17-51-33.jpg" alt="Image 1" />
              <img src='https://www.digitalindiagov.in/wp-content/uploads/2024/02/good3.jpg' alt="image 2"/>
              <img src="https://th.bing.com/th/id/OIP.3BAYZpaj4NZUWWckfRbbnAAAAA?w=225&h=169&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Image 2" />
              <img src="https://multiply.org.in/wp-content/uploads/2023/07/VPBY-e1689846649755.png" alt="Image 4" />
              <img src='https://th.bing.com/th/id/OIP.yhmxCx6IAbG1T-xxGP4vGAHaEM?rs=1&pid=ImgDetMain' alt="image 5"/>
            </div>
          </div>

          <Section id="details" title="Details" content="The Varishtha Pension Bima Yojana (VPBY) is a pension scheme introduced by the Government of India for senior citizens to ensure them a stable income during their retirement years." />
          <Section id="benefits" title="Benefits" content={
            <>
              <ul>
                <li>	Fixed Rate of Return: Provides a fixed pension rate with returns of around 8% per annum.

</li>

                <li>		Tenure: The policy term is 10 years.
               

</li>
                <li>	 Return of Purchase Price: After 10 years, the original investment (purchase price) is returned to the policyholder.
                </li>
               
               <li>Loan Facility: A loan of up to 75% of the purchase price can be availed after three years of policy.</li>
              </ul>
              
            </>
          } />
          <Section id="eligibility" title="Eligibility" content={
            <ul>
              <li>Age: The minimum age to join the scheme is 60 years, with no maximum age limit.

</li>
              <li>	Residency: Must be an Indian citizen.
              </li>
              <li>
              Minimum Purchase Price: ₹1.5 lakh for a minimum monthly pension.
              </li>
            </ul>
          } />
          <Section id="application-process" title="Application Process" content={
            <ul>
            <li>1.Visit a nearby LIC office and collect the application form.
</li>
<li>2.Complete the form and submit it along with necessary documents.</li>
<li>3.Pay the premium in cash, cheque, or demand draft.</li>


              
            </ul>
          } />
          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Varisthapension;