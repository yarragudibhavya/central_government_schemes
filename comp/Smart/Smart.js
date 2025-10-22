import React from 'react';
import Navbar2 from '../Navbar2';
import Sidebar from '../sidebar';
import Section from '../Section';
import FAQ from '../FAQ';
import "../../App.css"

 function Smart() {
   return (
     <div className="pmjdy-container">
        <Navbar2 
        name="Smart Cities Mission" 
       
      />
       <div className="main-content">
         <Sidebar />
         <div className="content-area">
          
           <div className="image-scroll-container">
             <div className="image-scroll-wrapper">
               <img src="https://thoothukudicorporation.org/wp-content/uploads/2022/05/Smart-City-Image-2.jpg" alt="Image 1" />
               <img src="https://assets.skyfilabs.com/images/blog/smart-city-based-major-projects.webp" alt="Image 2" />
               <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW2dXEKB4VjY4qqIS57vwuBwauE9o-2cWoIw&s" alt="Image 3" />
               <img src="https://st.adda247.com/https://currentaffairs.adda247.com/wp-content/uploads/multisite/sites/5/2023/05/02174852/SMART-City.jpg" alt="Image 4" />
             </div>
           </div>
 
           <Section id="details" title="Details" content="The Smart Cities Mission is an initiative by the Government of India launched in 2015 to drive economic growth and improve quality of life by harnessing technology, especially information technology, to create smart outcomes for cities. This mission aims to promote sustainable and inclusive cities that provide core infrastructure, a decent quality of life to citizens, and a clean and sustainable environment through the application of smart solutions." />
           <Section id="benefits" title="Benefits" content={
             <>
               <ul>
                 <li>Enhanced Quality of Life: Improved urban infrastructure, access to basic services, and better living standards.</li>
                 <li>Economic Growth: New business opportunities, job creation, and increased economic activities.</li>
                 <li>Efficient Resource Management: Smart management of water, electricity, waste, and other essential resources.</li>
                 <li>Environmental Sustainability: Emphasis on eco-friendly solutions and green spaces, promoting a cleaner and healthier environment.</li>
               </ul>
             </>
           } />
           <Section id="eligibility" title="Eligibility" content={
             <ul>
               <li>Nomination by State Government: Cities were nominated by their respective state governments based on certain criteria and readiness.</li>
               <li>Smart City Proposal (SCP): Each city submitted a Smart City Proposal, detailing a vision, mission, and plan for developing the area.</li>
               <li>Feasibility and Funding Capability: The city should demonstrate its ability to fund and sustain the projects.</li>
               <li>Citizen Engagement: Cities need to have mechanisms in place for active citizen participation and feedback.</li>
             </ul>
           } />
           <Section id="application-process" title="Application Process" content={
             <ul>
               <li>States nominate cities for the mission based on central government guidelines.</li>
               <li>SCPs were evaluated at the national level, and funding was allocated based on the strength and feasibility of proposals.</li>
               <li>The nominated cities then participated in a “Smart City Challenge” where they submitted proposals.</li>
             </ul>
           } />
           <Section id="document-requried" title="Document Requried" content={
             <ul>
               <li>Smart City Proposal (SCP): Including city vision, mission, development plan, and budget.</li>
               <li>Financial Plan: Budgetary breakdown, funding sources, and revenue generation models.</li>
               <li>Detailed Project Reports (DPRs): Documents on each specific project planned for the city.</li>
               <li>Public Consultation Records: Proof of citizen engagement in proposal preparation.</li>
               <li>Implementation Framework: Detailed roadmap and timeline for project completion.</li>
               <li>Category Certificate (if applicable): SC/ST/OBC/Minority certificate</li>
             </ul>
           } />
 
           <FAQ />
         </div>
       </div>
     </div>
   );
 }
 
 export default Smart;
 