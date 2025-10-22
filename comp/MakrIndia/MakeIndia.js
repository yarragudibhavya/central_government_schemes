import React from 'react';
import Navbar from './components/navbar';
import Sidebar from './components/Sidebar';
import Section from './components/Section';
import FAQ from './components/FAQ';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="container">
        <Sidebar />
        <div className="content">
          <div className="header">
            <h2>Make in India: Boosts manufacturing and promotes indigenous industries.</h2>
          </div>

          <div className="image-scroll-container">
            <div className="image-scroll-wrapper">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjQHZlKvcbYd-LdcahdvdUUDYEEwOoDIiMAw&s" alt="Image 1" />
              <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPtB96C8RaXNn47MmA9Iyh7WiyBGvBiEcw1A&s' alt="image 2"/>
              <img src="https://birac.nic.in/mii/images/mii_intro_flyer1.jpg" alt="Image 2" />
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFA2T90U2mQzkpbxJixA0cOg16gL0tqEk6Uw&s" alt="Image 4" />
              <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfiMgRFY3vYxRktfz_n-RArBXhETRu0x2mRQ&s' alt="image 5"/>


              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjQHZlKvcbYd-LdcahdvdUUDYEEwOoDIiMAw&s" alt="Image 1" />
              <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPtB96C8RaXNn47MmA9Iyh7WiyBGvBiEcw1A&s' alt="image 2"/>
              <img src="https://birac.nic.in/mii/images/mii_intro_flyer1.jpg" alt="Image 2" />
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFA2T90U2mQzkpbxJixA0cOg16gL0tqEk6Uw&s" alt="Image 4" />
              <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfiMgRFY3vYxRktfz_n-RArBXhETRu0x2mRQ&s' alt="image 5"/>
            </div>
          </div>

          <Section id="details" title="Details" content="
Make in India is a government initiative launched in 2014 to encourage domestic and international companies to manufacture products in India. The scheme aims to transform India into a global manufacturing hub, boost job creation, and increase industrial production by fostering innovation, improving infrastructure, and attracting foreign investments. It focuses on sectors like electronics, automobiles, textiles, and defense manufacturing." />
          <Section id="benefits" title="Benefits" content={
            <>
              <ul>
                <li>Ease of Doing Business: Simplified regulatory environment for new businesses.

</li>

                <li>Investment Support: Access to government incentives and subsidies.
               

</li>
                <li>Infrastructure Development: Enhanced industrial infrastructure.
                </li>
                <li>Job Creation: Contributes to employment opportunities across the nation.</li>
               
              </ul>
              
            </>
          } />
          <Section id="eligibility" title="Eligibility" content={
            <ul>
              <li>Open to both domestic and international companies.

</li>
              <li>Must comply with government regulations and sectoral guidelines.
              </li>
              
            </ul>
          } />
          <Section id="application-process" title="Application Process" content={
            <ul>
            <li>1.	Identify the industry sector and business model.
</li>
<li>2.Submit an application to relevant government departments or through the Make in India portal.</li>
<li>3.Obtain clearances from local and central authorities as required.</li>
<li>4.Comply with investment and operational regulations.</li>
              
            </ul>
          } />
          <FAQ />
        </div>
      </div>
    </div>
  );
}

expor