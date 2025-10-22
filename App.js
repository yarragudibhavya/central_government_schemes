import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RegistrationForm from './components/register/Register';
import SignIn from './components/Signin/Sign';
import Home from './components/Homapage/Home';
import WelfareSocialSecuritySchemes from './components/welfare/welfare';
import HealthcareSchemes from './components/Health/Healt';
import EducationSchemes from './components/education/Education';
import EmploymentSchemes from './components/Employ/Employ';
import AgricultureSchemes from './components/Agri/Agri';
import WomenChildDevelopmentSchemes from './components/Women/Women';
import FinancialSchemes from './components/Financial/Fin';
import InfrastructureSchemes from './components/Infra/Infra';
import EnvironmentalSchemes from './components/Envi/Envi';
import TechnologyInnovationSchemes from './components/Techno/Techno';
import HousingAndUrbanDevelopmentSchemes from './components/House/House';
import TransportAndMobilitySchemes from './components/Transport/Trans';
import OldAgeAndSeniorCitizenSchemes from './components/Oldage/Oldage';
import FoodSecurityAndNutritionSchemes from './components/Food/Food';
import PMJAY from './comp/PMJAY/PMJAY';
import "./App.css"
import PMMSSY from './comp/PMSSY/PMSSY';
import MNGER from './comp/MNGER/Mnger';
// import Contact from './components/Contact/Contact';
import TeamPage from './components/Contact/Contact';
import PMFBY from './comp/PMFSY/PMFBY';
import Midday from './comp/MIdday/Midaday';
import Sikshya from './comp/Sikshya/Sikshya';
import Vikas from './comp/Vikas/Vikas';
import Scholar from './comp/Scholar/Scholar';
import Swatch from './comp/Swatch/Swatch';
import Ujjal from './comp/Ujjal/Ujjal';
import Sadak from './comp/Sadak/Sadak';
import Sagarmala from './comp/Sagarmala/Sagarmala';
import Digital from './comp/Digital/Digital';
import Cyber from './comp/Cyber/Cyber';
import Ai from './comp/Ai/Ai';
import Soil from './comp/Soil/Soil';
import Kisan from './comp/Kaisan/Kisan';
import AboutUs from './components/About';
import Solar from './comp/Solarmission/Solarmission';
import PMJDY from './comp/PMJDY/PMJDY';
import APY from './comp/APY/APY';
import PMJJBY from './comp/PMJJBY/PMJJBY';
import PMSBY from './comp/PMSBY/PMSBY';
 import JJM from './comp/JJM/JJM';
import Namami from './comp/Namami/Namami';
 import SBM from './comp/SBM/SBM';
import WaterSchemes from './components/Water/Water';
import Startup from './comp/Startup/Startup';
import Make from './comp/Make/Make';
import Food from './comp/Food/Food';
import Child from './comp/Child/Child';
import Poshan from './comp/Poshan/Poshan';
import Electric from './comp/Electric/Electric';
import Beti from './comp/Beti/Beti';
import Vandan from './comp/Vandan/Vandan';
import ICDS from './comp/ICDS/ICDS';
import AMRUT from './comp/AMRUT/Amrut';
import Smart from './comp/Smart/Smart';
import Awas from './comp/Awas/Awas';
import Parivahan from './comp/Parivan/Parivan';
import ContactUS from './components/Contact/Contact';

function App() {
  return (
    <Router>
      <Routes>

          <Route path="/"
           element={<Home />} />
          <Route path="/welfare" element={<WelfareSocialSecuritySchemes />} />
          <Route path="/health" element={<HealthcareSchemes />} />
          <Route path="/education" element={<EducationSchemes />} />
          <Route path="/employ" element={<EmploymentSchemes />} />
          <Route path="/agri" element={<AgricultureSchemes />} />
          <Route path="/women-employment" element={<WomenChildDevelopmentSchemes />} />
          <Route path="/finance" element={<FinancialSchemes />} />
          <Route path="/infrastructure" element={<InfrastructureSchemes />} />
          <Route path="/environment" element={<EnvironmentalSchemes />} />
          <Route path="/water" element={<WaterSchemes />} />
          <Route path="/technology" element={<TechnologyInnovationSchemes />} />
          <Route path="/house-schmes" element={<HousingAndUrbanDevelopmentSchemes />} />
          <Route path="/transport-schmes" element={<TransportAndMobilitySchemes />} />
          <Route path="/oldage-schmes" element={<OldAgeAndSeniorCitizenSchemes />} />
          <Route path="/food-schmes" element={<FoodSecurityAndNutritionSchemes />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contactus" element={<ContactUS />} />

          {/* <Route path="/water" element={< />} /> */}



          {/* individual scheme details */}


          <Route path="/health-PMJAY" element={<PMJAY />} />
          <Route path="/health-PMMSSY" element={<PMMSSY />} />
          <Route path="/employ-MNGER" element={<MNGER />} />
          <Route path="/employ-vikas" element={<Vikas/>} />
          <Route path="/education-middaymeals" element={<Midday />} />
           <Route path="/environment-solar" element={<Solar />} />
          <Route path="/environment-swatch" element={<Swatch />} />
          <Route path="/environment-ujjal" element={<Ujjal />} />
           {/* <Route path="/infrastructure-Pariyojana" element={<Pari />} />  */}
          <Route path="/infrastructure-sadak" element={<Sadak/>} />
          <Route path="/infrastructure-sagarmala" element={<Sagarmala/>} />

          <Route path="/finance-digital" element={<Digital/>} />
          <Route path="/finance-startup" element={<Startup/>} />
          <Route path="/finance-makeindia" element={<Make/>} />



          <Route path="/technology-digital" element={<Digital/>} />

          <Route path="/technology-cyber" element={<Cyber/>} />
          <Route path="/technology-ai" element={<Ai/>} />
          <Route path="/agri-fasal" element={<PMFBY />} />
          <Route path="/agri-soil" element={<Soil/>} />
          <Route path="/education-scholar" element={<Scholar/>} />
          <Route path="/education-sikshya" element={<Sikshya/>} />


          <Route path="/welfare-APY" element={<APY/>} />
          <Route path="/welfare-PMJDY" element={<PMJDY/>} />
          <Route path="/welfare-PMJJBY" element={<PMJJBY/>} />
          <Route path="/welfare-PMSBY" element={<PMSBY/>} />



          <Route path="/oldage-pension" element={<APY/>} />
          <Route path="/oldage-ignoaps" element={<PMJDY/>} />
          <Route path="/oldage-senior" element={<PMSBY/>} />




           <Route path="/water-jjm" element={<JJM/>} />
          <Route path="/water-namami" element={<Namami/>} />
          <Route path="/water-sbm" element={<SBM/>} />
         
        
          <Route path="/food-act" element={<Food/>} />
          <Route path="/food-child" element={<Child/>} />
          <Route path="/food-poshan" element={<Poshan/>} />


   
          <Route path="/Trans-parivahan" element={<Parivahan/>} />
          <Route path="/Trans-hybrid" element={<Electric/>} />
          {/* <Route path="/Trans-UDHAN" element={<UDHAN/>} /> */}


          <Route path="/women-beti" element={<Beti/>} />
          <Route path="/women-vandan" element={<Vandan/>} />
          <Route path="/women-ICDS" element={<ICDS/>} />

    
          <Route path="/house-AMRUT" element={<AMRUT/>} />
          <Route path="/house-smart" element={<Smart/>} />
          <Route path="/house-Awas" element={<Awas/>} /> 
         


          
          {/* individual scheme details */}







          <Route path="/signup" element={<RegistrationForm />} />
          <Route path="/signin" element={<SignIn />} />
      </Routes>
    </Router>
  );
}

export default App;
