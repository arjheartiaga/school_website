// src/App.js
import './App.css';
import { Link, Routes, Route, useLocation } from 'react-router-dom';
import React, { useState, useEffect } from 'react';

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import Home from './pages/Home/Home';
import Courses from './pages/Courses/Courses';
import About from './pages/About/About';
import Blog from './pages/Gallery/Gallery';
import Contact from './pages/Contact/Contact';
import Profile from './pages/Profile/Profile';
import History from './pages/History/History';
import Mission from './pages/Mission/Mission';
import Explore from './pages/Explore/Explore';
import Buttom from './pages/Buttom/Buttom';
import Program from './pages/Program/Program';
import Bsis from './pages/Bsis/Bsis';
import Tourism from './pages/Tourism/Tourism';
import Education from './pages/Education/Education';
import Facilities from './pages/Facilities/Facilities';
import Criminology from './pages/Criminology/Criminology';
import QualityPolicy from './pages/Quality-policy/Quality-policy';
import AcadsCalendar from './pages/AcadsCalendar/AcadsCalendar'; 
import Login from "./pages/Login/Login"; 
import Register from "./pages/Login/Register"; 
import StudentAffairs from "./pages/StudentAffairs/StudentAffairs"; 
import EventActivities from "./pages/EventActivities/EventActivities";
import Alumni from "./pages/Alumni/Alumni";
import ShareStory from "./pages/Alumni/ShareStory";
import ChatBot from './pages/Chatbot/Chatbot';

import Is from './pages/Is/Is';
import Crim from './pages/Crim/Crim';
import Bstm from './pages/Bstm/Bstm';
import Educ from './pages/Educ/Educ';

import logo from './utils/images/logo.jpg';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();

  // ---------- SCROLL EFFECTS ----------
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ---------- ADD HOME PAGE CLASS ----------
  useEffect(() => {
    if (location.pathname === '/' || location.pathname === '/home') {
      document.body.classList.add('home-page');
    } else {
      document.body.classList.remove('home-page');
    }
  }, [location.pathname]);

  // ---------- TRACK VISIT ON HOME PAGE ----------
  useEffect(() => {
    if (location.pathname === '/' || location.pathname === '/home') {
      fetch('https://yourdomain.com/backend/track_visit.php')
        .then(res => res.json())
        .then(data => console.log('Visit tracked:', data))
        .catch(err => console.error(err));
    }
  }, [location.pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Navbar
        expand="lg"
        fixed="top"
        className={`navbar-transparent w-100 ${scrolled ? 'scrolled' : ''}`}
      >
        <Container fluid className="px-3">
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
            <img
              src={logo}
              alt="Danao Technological College official logo"
              className="me-2 rounded-circle border border-white"
              style={{ width: '60px', height: '60px', objectFit: 'cover' }}
            />
            <span className="text-light fw-semibold fs-6 fs-md-5 lh-1">
              Danao Technological College
            </span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" className="bg-light" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav className="text-end">
              <Nav.Link as={Link} to="/" className="text-uppercase text-light">Home</Nav.Link>
              {/* Academics Dropdown */}
              <NavDropdown
                title={<span className="text-uppercase text-light lh-1 fw-semibold fs-6 fs-sm-5 fs-md-4 fs-lg-3">Academics</span>}
                id="academics-dropdown"
                menuVariant="dark"
              >
                <NavDropdown.Item as={Link} to="/program">Program Offerings</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/AcadsCalendar">School Calendar</NavDropdown.Item>
                <NavDropdown title="Program Description" id="description-dropdown">
                  <NavDropdown.Item as={Link} to="/Is">INFORMATION SYSTEM (BSIS)</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/Crim">CRIMINOLOGY (BSCRIM)</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/Bstm">TOURISM MANAGEMENT (BSTM)</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/Educ">TEACHER EDUCATION (BTVTED)</NavDropdown.Item>
                </NavDropdown>
              </NavDropdown>
              {/* About Dropdown */}
              <NavDropdown
                title={<span className="text-uppercase text-light">About</span>}
                id="about-dropdown"
                menuVariant="dark"
              >
                <NavDropdown.Item as={Link} to="/about">About DTC</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/gallery">Gallery</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/contact">Contact</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/Quality-policy">Quality Policy</NavDropdown.Item>
              </NavDropdown>
              <Nav.Link as={Link} to="/profile" className="text-uppercase text-light">Faculty Profile</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/history" element={<History />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/Buttom" element={<Buttom />} />
          <Route path="/program" element={<Program />} />
          <Route path="/Bsis" element={<Bsis />} />
          <Route path="/Is" element={<Is />} />
          <Route path="/Crim" element={<Crim />} />
          <Route path="/Bstm" element={<Bstm />} />
          <Route path="/Educ" element={<Educ />} />
          <Route path="/Facilities" element={<Facilities />} />
          <Route path="/Tourism" element={<Tourism />} />
          <Route path="/Education" element={<Education />} />
          <Route path="/Criminology" element={<Criminology />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/Quality-policy" element={<QualityPolicy />} />
          <Route path="/AcadsCalendar" element={<AcadsCalendar />} />
          <Route path="/StudentAffairs" element={<StudentAffairs />} />
          <Route path="/EventActivities" element={<EventActivities />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/share-story" element={<ShareStory />} />
        </Routes>
      </div>

      {showScrollTop && (
        <button className="scroll-to-top-chat" onClick={scrollToTop}>↑</button>
      )}

      <ChatBot />
    </div>
  );
}

export default App;
