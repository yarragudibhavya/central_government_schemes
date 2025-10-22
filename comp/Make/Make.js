import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Make() {

  const images = [
    "https://bsmedia.business-standard.com/_media/bs/img/article/2014-09/25/full/1411639695-9678.jpg",
    "https://www.caonweb.com/images/modi.jpeg"
   
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 
        name="Make in India" 
        type="Make" 
      />

      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          <Carousel images={images} />

          <Section 
            id="details" 
            title="Details" 
            content="Make in India is a government initiative launched in 2014 to encourage domestic and international companies to manufacture products in India. The scheme aims to transform India into a global manufacturing hub, boost job creation, and increase industrial production by fostering innovation, improving infrastructure, and attracting foreign investments. It focuses on sectors like electronics, automobiles, textiles, and defense manufacturing." 
          />

          <Section 
            id="benefits" 
            title="Benefits" 
            content={
              <ul>
                <li>Ease of Doing Business: Simplified regulatory environment for new businesses.</li>
                <li>Investment Support: Access to government incentives and subsidies.</li>
                <li>Infrastructure Development: Enhanced industrial infrastructure.</li>
                <li>Job Creation: Contributes to employment opportunities across the nation.</li>
              </ul>
            } 
          />

          <Section 
            id="eligibility" 
            title="Eligibility" 
            content={
              <ul>
                <li>Open to both domestic and international companies.</li>
                <li>Must comply with government regulations and sectoral guidelines.</li>
              </ul>
            } 
          />

          <Section 
            id="application-process" 
            title="Application Process" 
            content={
              <ul>
                <li>Identify the industry sector and business model.</li>
                <li>Submit an application to relevant government departments or through the Make in India portal.</li>
                <li>Obtain clearances from local and central authorities as required.</li>
                <li>Comply with investment and operational regulations.</li>
              </ul>
            } 
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Make;
