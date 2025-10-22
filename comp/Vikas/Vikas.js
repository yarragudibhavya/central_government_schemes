import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import Carousel from '../../components/Carousel/Carousel';

function Vikas() {
  const images = [
    "https://www.jagranimages.com/images/newimg/13012023/13_01_2023-pmkvy_23294004.webp",
    "https://tazacharcha.com/wp-content/uploads/2024/07/pmvy-2-1.png-scaled.webp"
  ];

  return (
    <div className="vikas-container">
      <Navbar2 
        name="Pradhan Mantri Kaushal Vikas Yojana" 
        type="PMKVY" 
      />

      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          
          {/* Image Carousel */}
          <Carousel images={images} />

          <Section 
            id="details"
            title="Details"
            content="The main objective of PMKVY is to provide skill development and certification to youth in various trades and sectors, boosting their employability or enabling them to become self-employed."
          />

          <Section 
            id="benefits"
            title="Benefits"
            content={
              <>
                <ul>
                  <li>Skill Certification: Training under PMKVY helps candidates gain certifications that are recognized by employers, adding to their job prospects.</li>
                  <li>Improved Employability: The program equips candidates with the skills required by various industries, improving their chances of getting employed.</li>
                  <li>Government Subsidy: The government provides financial assistance for training, and in many cases, candidates may receive a stipend during the training.</li>
                  <li>Industry-Relevant Skills: The training modules are designed with input from various industries to ensure that the skills taught are in demand.</li>
                </ul>
                <p>Who can Benefit?</p>
                <ul>
                  <li>Unemployed Youth (15–45 Years): The primary focus of PMKVY is on unemployed youth who are looking to acquire new skills to improve their chances of getting a job. Youth in the age group of 15 to 45 years can apply for the program.</li>
                  <li>School and College Dropouts: School or college dropouts, especially those who have had to leave formal education early, can benefit from PMKVY by gaining practical, market-driven skills that will help them secure employment or start their own business.</li>
                  <li>Persons with Disabilities (PWD): PMKVY includes special provisions for individuals with disabilities. These individuals are encouraged to take part in skill development programs tailored to their needs and abilities.</li>
                  <li>Women in Rural Areas: The PMKVY scheme emphasizes women’s empowerment in rural areas. Training in areas such as tailoring, handicrafts, agriculture, and animal husbandry enables women to become self-reliant and financially independent.</li>
                </ul>
              </>
            }
          />

          <Section 
            id="eligibility"
            title="Eligibility"
            content={
              <ul>
                <li>Age Limit: Candidates should be between the ages of 15 and 45 years.</li>
                <li>Educational Qualification: There is no specific educational qualification required for short-term training. However, for some specialized programs, basic literacy and numeracy may be required.</li>
                <li>Specific Categories: Special provisions are made for people from economically weaker sections, women, persons with disabilities, and other marginalized groups.</li>
              </ul>
            }
          />

          <Section 
            id="application-process"
            title="Application Process"
            content={
              <ul>
                <li>Online Registration: Candidates can apply for PMKVY training programs via the official website (https://pmkvyofficial.org) or visit the nearest PMKVY training center. Candidates need to fill in their personal details, contact information, and select the course they are interested in.</li>
                <li>Verification of Documents: Applicants need to submit certain documents like proof of age, educational qualifications, Aadhaar number, etc., for verification.</li>
                <li>Training Period: Once enrolled, candidates undergo the necessary training for the specified period.</li>
                <li>Assessment and Certification: After completing the training, candidates must appear for an assessment to test their skills. Successful candidates will be awarded a certificate recognized by the government and industry partners.</li>
              </ul>
            }
          />

          <FAQ />
        </div>
      </div>
    </div>
  );
}

export default Vikas;
