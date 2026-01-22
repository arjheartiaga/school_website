import React, { useState } from 'react';
import './StudentAffairs.css';
import Buttom from "../Buttom/Buttom";

/* Images */
import arnel from '../../utils/image/arnel.jpg';
import magencio from '../../utils/image/magen.jpg';
import charissa from '../../utils/image/cha.jpg';
import rachel from '../../utils/image/riyan.jpg';
import siya from '../../utils/image/jose.jpg';
import julius from '../../utils/image/albert.jpg';
import ruel from '../../utils/image/ruel.jpg';
import renzell from '../../utils/image/flores.jpg';
import jamela from '../../utils/image/jamela.jpg';

// Import mga images sa pinaka-itaas ng file
import dtcDaysImage from '../../utils/image/dtcdays.png';
import graduationImage from '../../utils/image/graduation.jpg';
import buddanceImage from '../../utils/image/paati.jpg';
import healthImage from '../../utils/image/health.png';
import culturalImage from '../../utils/image/cultural.png';
import studentGovImage from '../../utils/image/student-gov.png';
import sportsImage from '../../utils/image/sports.png';

import dtcLogoImage from '../../utils/images/logo.jpg';


const StudentAffairs = () => {
  const [activeSection, setActiveSection] = useState('organizational-chart');

  const sections = [
    { id: 'organizational-chart', label: 'Organizational Chart' },
    { id: 'sas-office', label: 'SAS Office' },
    { id: 'vision-mission', label: 'Vision & Mission' },
    { id: 'gad-office', label: 'GAD Office' }
  ];

  return (
    <div className="student-affairs-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="college-badge">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h1>Damon Police College</h1>
          </div>
          <div className="header-subtitle">
            <h2>Office of the Student Affairs</h2>
            <p>Committed to Student Development and Welfare</p>
          </div>
        </div>
      </header>

      {/* Navigation */}
<nav className="main-nav">
  <div className="nav-container">
    <div className="sas-navigation-tabs">
      {sections.map((section) => (
        <button
          key={section.id}
          className={`nav-tab ${activeSection === section.id ? 'active' : ''}`}
          onClick={() => setActiveSection(section.id)}
        >
          {section.label}
        </button>
      ))}
    </div>
  </div>
</nav>

      <main className="main-content">
        {/* Organizational Chart Section */}
        {activeSection === 'organizational-chart' && (
          <div className="org-chart">
            {/* HEADER LANG MAY BACKGROUND */}
            <div className="org-header">
              <h1 className="org-title">Office of the Student Affairs</h1>
              <h3 className="org-subtitle">Organizational Chart</h3>
            </div>

            {/* BODY */}
            <div className="org-body">
              {/* President */}
              <div className="org-level">
                <div className="org-card">
                  <img src={arnel} alt="Arnel B. Quino" />
                  <h4>Arnel B. Quino, PhD</h4>
                  <p>College President</p>
                </div>
              </div>

              {/* SAS Adviser */}
              <div className="org-level">
                <div className="org-card">
                  <img src={magencio} alt="Magencio Celis" />
                  <h4>Magencio Celis</h4>
                  <p>SAS Adviser</p>
                </div>
              </div>

              {/* SAS Assistant Adviser */}
              <div className="org-level">
                <div className="org-card">
                  <img src={charissa} alt="Charissa G. Eisma" />
                  <h4>Charissa G. Eisma</h4>
                  <p>SAS Assistant Adviser</p>
                </div>
              </div>

              {/* Coordinators */}
              <div className="org-row">
                <div className="org-card small">
                  <img src={rachel} alt="Rachel Jumgo" />
                  <h5>Rachel Jumgo, RGC</h5>
                  <p>Guidance Services</p>
                </div>

                <div className="org-card small">
                  <img src={siya} alt="Siya Jane Sabete" />
                  <h5>Siya Jane M. Sabete, RN</h5>
                  <p>Health Services</p>
                </div>

                <div className="org-card small">
                  <img src={julius} alt="Julius Jesse Estose" />
                  <h5>Julius Jesse J. Estose</h5>
                  <p>Culture & Arts</p>
                </div>

                <div className="org-card small">
                  <img src={ruel} alt="Ruel S. Villamor" />
                  <h5>Ruel S. Villamor</h5>
                  <p>Sports Coordinator</p>
                </div>

                <div className="org-card small">
                  <img src={renzell} alt="Renzell Suello" />
                  <h5>Renzell Suello</h5>
                  <p>Publication Adviser</p>
                </div>

                <div className="org-card small">
                  <img src={jamela} alt="Jamela B. Cando" />
                  <h5>Jamela B. Cando</h5>
                  <p>Student Organizations</p>
                </div>
              </div>
            </div>
          </div>
        )}
{/* 2. SAS OFFICE (Second Image) */}
{activeSection === 'sas-office' && (
  <section className="content-section sas-office-section">
    <div className="sas-header-image2">
      <h1>STUDENTS AND SERVICES (SAS) OFFICE</h1>
      <div className="dashed-line"></div>
    </div>
    
    {/* Direct activities without SAS ACTIVITIES heading */}
    <div className="sas-activities-container">
      <div className="activities-column">
        {/* Left Column */}
        <div className="activity-column">
          <div className="activity-item-image2">
            <h3>DTC DAYS</h3>
            <div className="activity-image-wrapper">
              <img src={dtcDaysImage} alt="DTC Days Celebration" className="activity-picture" />
            </div>
          </div>
          
          <div className="activity-item-image2">
            <h3>GRADUATION DAY</h3>
            <div className="activity-image-wrapper">
              <img src={graduationImage} alt="Graduation Day 2024" className="activity-picture" />
            </div>
          </div>
          
          <div className="activity-item-image2">
            <h3>BUDDANCE SERVICES</h3>
            <div className="activity-image-wrapper">
              <img src={buddanceImage} alt="Buddance Services Event" className="activity-picture" />
            </div>
          </div>
        </div>
        
        {/* Right Column */}
        <div className="activity-column">
          <div className="activity-item-image2">
            <h3>HEALTH SERVICES</h3>
            <div className="activity-image-wrapper">
              <img src={healthImage} alt="Health Services" className="activity-picture" />
            </div>
          </div>
          
          <div className="activity-item-image2">
            <h3>CULTURAL SERVICES</h3>
            <div className="activity-image-wrapper">
              <img src={culturalImage} alt="Cultural Activities" className="activity-picture" />
            </div>
          </div>
          
          <div className="activity-item-image2">
            <h3>STUDENT GOVERNMENT</h3>
            <div className="activity-image-wrapper">
              <img src={studentGovImage} alt="Student Government" className="activity-picture" />
            </div>
          </div>
          
          <div className="activity-item-image2">
            <h3>SPORTS SERVICES</h3>
            <div className="activity-image-wrapper">
              <img src={sportsImage} alt="Sports Activities" className="activity-picture" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)}

      {/* 3. VISION, MISSION, GOALS (With DTC Logo in Center) */}
{activeSection === 'vision-mission' && (
<section className="content-section vision-mission-section">
  {/* Header with DTC Logo in Center */}
  <div className="vm-header">
    <div className="vm-logo-container">
      <div className="dtc-logo-circle">
        <img src={dtcLogoImage} alt="DTC Logo" />
      </div>
    </div>
    <h1 className="vm-college-name">DANAO TECHNOLOGICAL COLLEGE</h1>
    <div className="vm-year">2021</div>
  </div>
    
    {/* Vision Section */}
    <div className="vm-section vision-box">
      <div className="vm-title-container">
        <div className="vm-title-line"></div>
        <h2 className="vm-title">VISION</h2>
        <div className="vm-title-line"></div>
      </div>
      <div className="vm-content">
        <p className="vm-text">
          Our vision is a vibrant campus where each student has the motivation they need to succeed, 
          participate, and make a significant contribution to the community.
        </p>
      </div>
    </div>
    
    {/* Mission Section */}
    <div className="vm-section mission-box">
      <div className="vm-title-container">
        <div className="vm-title-line"></div>
        <h2 className="vm-title">MISSION</h2>
        <div className="vm-title-line"></div>
      </div>
      <div className="vm-content">
        <p className="vm-text">
          Our goal is to offer support services that improve students' quality of life, 
          promote personal development, and motivate them to get involved on campus.
        </p>
      </div>
    </div>
    
    {/* Goals Section */}
    <div className="vm-section goals-box">
      <div className="vm-title-container">
        <div className="vm-title-line"></div>
        <h2 className="vm-title">GOALS</h2>
        <div className="vm-title-line"></div>
      </div>
      <div className="vm-content">
        <p className="vm-text">
          To achieve our mission, we focus on several key goals:
        </p>
        <ul className="vm-goals-list">
          <li className="vm-goal-item">Foster a supportive and inclusive environment for all students.</li>
          <li className="vm-goal-item">Promote leadership development and civic engagement.</li>
          <li className="vm-goal-item">Facilitate access to resources that enhance academic and personal success.</li>
          <li className="vm-goal-item">Encourage involvement in clubs, organizations, and publications that enrich the student experience.</li>
        </ul>
      </div>
    </div>
  </section>
)}
        {/* 4. GAD OFFICE (Fourth Image) */}
        {activeSection === 'gad-office' && (
          <section className="content-section gad-office-section">
            <div className="gad-header-image4">
              <h1>GENDER AND DEVELOPMENT (GAD) OFFICE</h1>
            </div>
            
            <div className="gad-content-image4">
              <div className="gad-left-column">
                <div className="program-activities-image4">
                  <h2>PROGRAM OF ACTIVITIES</h2>
                  <div className="activities-list-image4">
                    <div className="activity-item-image4">Gender Sensitivity Orientation</div>
                    <div className="activity-item-image4">Livelihood Skills Training for Men and Women</div>
                    <div className="activity-item-image4">Gender Awareness Seminar</div>
                    <div className="activity-item-image4">GAD Concepts Seminar</div>
                    <div className="activity-item-image4">HIV Awareness Seminar</div>
                    <div className="activity-item-image4">Mental Health Awareness Seminar</div>
                    <div className="activity-item-image4">Human Rights Seminar</div>
                    <div className="activity-sub-item-image4">• "Anti-Bastos" Law</div>
                    <div className="activity-sub-item-image4">• Anti-Sexual Harassment Law</div>
                    <div className="activity-item-image4">Work Ethics and Anti-Sexual Harassment Seminar (WEASH) for Student Interns/On-the-Job Trainees</div>
                  </div>
                </div>
              </div>
              
              <div className="gad-right-column">
                <div className="gad-corner-image4">
                  <h2>GAD CORNER</h2>
                  <div className="gad-corner-items">
                    <div className="corner-item-image4 stop-harassment">STOP HARASSMENT</div>
                    <div className="corner-item-image4 bide">BELONGING INCLUSION DIVERSITY EQUITY</div>
                    <div className="corner-item-image4 banal-bastos">BANAL BASTOS LAW</div>
                    <div className="corner-item-image4 gender-equality">Gender Equality</div>
                    <div className="corner-item-image4 we-are-equal">WE ARE EQUAL</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>Damon Police College - Student Affairs Office © {new Date().getFullYear()}</p>

      
        {/* Footer */}
        <div className="py-1">
          <Buttom />
        </div>
     
      </footer>
    </div>
    
  );
};

export default StudentAffairs;