import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Namami() {
  const images = [
    "https://i.ytimg.com/vi/TUpyzpxEbkA/maxresdefault.jpg", // Example Image 1
    "https://3.bp.blogspot.com/-kT1BudS-xis/XAfx0OIy6LI/AAAAAAAAA0g/TvM6_2mtCkc9Xe4cKUR9YVZBAmhd2uvvACEwYBhgL/s640/ganga.png", // Example Image 2
    "https://images.hindustantimes.com/img/2022/12/17/1600x900/_a8bf9d8e-fea1-11e7-b4bc-5499dc23e9cf_1671265355551_1671265355551.jpg", // Example Image 3
    "https://i.ytimg.com/vi/mdonqWTSumU/hqdefault.jpg", // Example Image 4
    "https://img.punjabkesari.in/multimedia/914/0/0X0/0/static.punjabkesari.in/2023_6image_09_20_224204124namamigangeprogramme.jp-ll.jpg", // Example Image 5
  ];

  return (
    <div className="pmjdy-container">
      <Navbar2 name={" Namami Gange Programme"} className="pmjdy-navbar" />

      <div className="main-content">
        <Sidebar className="pmjdy-sidebar" />
        
        <div className="content-area">
          {/* Carousel Component */}
          <Carousel images={images} className="pmjdy-carousel" />

          {/* Details Section */}
          <Section
            id="details"
            title="Details"
            content="The Namami Gange Programme is a flagship initiative launched by the Government of India in 2014 under the Ministry of Jal Shakti. Its objective is to rejuvenate the Ganga River by reducing pollution, conserving and restoring the river ecosystem, and promoting sustainable use of its resources. It integrates efforts to clean and protect the Ganga with sustainable development."
            className="pmjdy-section"
          />

          {/* Benefits Section */}
          <Section
            id="benefits"
            title="Benefits"
            content={
              <ul className="pmjdy-list">
                <li>Environmental Benefits: Cleaner water in the Ganga River and its tributaries, improved biodiversity and ecological balance.</li>
                <li>Health Benefits: Reduction in waterborne diseases through improved water quality.</li>
                <li>Employment Generation: Creation of jobs in sewage treatment, river cleaning, and infrastructure projects.</li>
                <li>Community Engagement: Improved awareness and participation of local communities in environmental conservation.</li>
              </ul>
            }
            className="pmjdy-section"
          />

          {/* Eligibility Section */}
          <Section
            id="eligibility"
            title="Eligibility"
            content={
              <ul className="pmjdy-list">
                <li>Local Communities: Residents of areas along the Ganga River and its tributaries.</li>
                <li>Municipalities: Urban local bodies in towns and cities along the Ganga are responsible for implementing sewage infrastructure projects.</li>
                <li>Farmers and Villages: Areas involved in afforestation and rural sanitation projects.</li>
              </ul>
            }
            className="pmjdy-section"
          />

          {/* FAQ Section */}
          <FAQ className="pmjdy-faq" />
        </div>
      </div>
    </div>
  );
}

export default Namami;
