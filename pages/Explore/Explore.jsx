import React from 'react';
import { Link } from 'react-router-dom';
import './Explore.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Buttom from '../../pages/Buttom/Buttom';
import school from '../../utils/images/school.jpg';
import campus from '../../utils/images/campus.png';
import homepageheader from '../../utils/images/home-page-header.jpg';
import alumni from '../../utils/images/alumni.jpg';

const exploreItems = [
  { title: "History & Foundation", image: school, path: "/History" },
  { title: "Campus Facilities", image: campus, path: "/Facilities" },
  { title: "Alumni", image: alumni, path: "/alumni" },
  { title: "Explore DTC", image: homepageheader, path: "/about" },
];

const Explorerr = () => {
  return (
    <div className="explore-container text-center py-4">
      
      <h1 className="explore-heading mb-5">
        Danao Technological College
      </h1>

      {/* Top Row */}
      <div className="row g-4 justify-content-center mb-4">
        {exploreItems.slice(0, 2).map((item, index) => (
          <div className="col-12 col-lg-6" key={index}>
            <Link to={item.path} className="explore-link">
              <div className="explore-card-box">
                <img
                  src={item.image}
                  alt={item.title}
                  className="explore-card-image"
                />
                <div className="explore-card-content">
                  <h5 className="explore-card-title">
                    <i className="fas fa-angle-right me-2"></i>
                    {item.title}
                  </h5>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Bottom Row */}
      <div className="row g-4 justify-content-center">
        {exploreItems.slice(2, 4).map((item, index) => (
          <div className="col-12 col-lg-6" key={index}>
            <Link to={item.path} className="explore-link">
              <div className="explore-card-box">
                <img
                  src={item.image}
                  alt={item.title}
                  className="explore-card-image"
                />
                <div className="explore-card-content">
                  <h5 className="explore-card-title">
                    <i className="fas fa-angle-right me-2"></i>
                    {item.title}
                  </h5>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <Buttom />
      </div>
    </div>
  );
};

export default Explorerr;
