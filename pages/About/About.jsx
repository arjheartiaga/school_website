import React from 'react';
import './About.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import ChooseSection from '../../components/ChooseSection/ChooseSection';
import History from '../../pages/History/History';
import Mission from '../../pages/Mission/Mission';

import ExploreDtc from '../Buttom/Buttom';


function About() {
  return (
    <div className="about-page">
      {/* ✅ Background Header */}
      <header className="about-header">
        <div className="container h-100 d-flex flex-column align-items-center justify-content-center text-light text-center">
          <h1 className="fw-semibold">About Us</h1>
          <p className="w-75 mb-5">
          </p>
        </div>
      </header>
           <br></br>
            <br></br>
            <br></br>
            <br></br> 
            <br></br>
            <br></br>
            <br></br>
            <br></br> 
            <br></br>
            <br></br> 
            <br></br>
            <br></br>
      <div className="py-0">
        <ChooseSection />
      </div>
     <div className="py-1">
        <History />
      </div>
    <div className="py-1">
        <Mission />
      </div>
      <div className="py-1">
        <ExploreDtc />
      </div>
       
        
    </div>
  )
}

export default About;