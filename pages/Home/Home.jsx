import React, { useState, useEffect } from 'react';
import './Home.css';
import { Link } from 'react-router-dom';
import ChooseSection from '../../components/ChooseSection/ChooseSection';
import StartCoursesImg from '../../utils/images/start-courses-img.jpg';
import Program from '../Program/Program';
import Buttom from '../Buttom/Buttom';
import 'bootstrap/dist/css/bootstrap.min.css';
// Slideshow images
import Slide1 from '../../utils/images/school.jpg';
import Slide2 from '../../utils/images/blog2-img.jpg';
import Slide3 from '../../utils/images/blog3-img.jpg';
import Slide4 from '../../utils/images/blog1-img.jpg';


function Home() {
  const slides = [Slide1, Slide2, Slide3, Slide4];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevIndex) => (prevIndex + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="home-page">
      {/* 🔁 Background slideshow fixed at back */}
      <div className="slideshow-wrapper">
        <img
          src={slides[currentSlide]}
          alt={`Slide ${currentSlide + 1}`}
          className="slideshow-img"
          draggable={false}
        />
      </div>

      {/* 🧩 Header with title/content that scrolls with the page */}
      <header className="home-header">
      </header>
 <br></br>
            <br></br>
            <br></br> 
      {/* ✅ Now scrolling works normally below the fixed slideshow */}
      <div className="py-1">
        <ChooseSection />
      </div>
 <div className="py-1">
        <Program />
      </div>
      <div className="py-5 bg-light">
        <div className="container">
          <div className="row d-flex align-items-center justify-content-around">
            <div className="col-lg-5">
              <h2 className="text-capitalize">Course catalog</h2>
              <p>Explore the academic programs offered by Danao Technological College for SY 2024</p>
              <Link to="/courses">
                <button type="button" className="btn btn-danger btn-lg">
                  Browse Courses
                </button>
              </Link>
            </div>
            <div className="col-lg-5 mt-5 mt-lg-0">
              <img src={StartCoursesImg} className="img-fluid" alt="" />
            </div>
          </div>
        </div>
      </div>
        <div className="py-1">
        <Buttom />
      </div>
    </div>
  );
}

export default Home;
