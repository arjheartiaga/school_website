import React from 'react';
import videoFile from '../../utils/images/video.mp4';
import { Link, useLocation } from 'react-router-dom';
import './ChooseSection.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Announcements from '../../components/Announcements/Announcements';
function ChooseSection() {
  const location = useLocation();

  const cards = [
    {
      icon: 'fas fa-search',
      title: 'Explore DTC',
      button: 'Learn More ',
      link: 'Explore',
      isLink: true,
    },
    {
      icon: 'fas fa-university',
      title: 'Event',
      button: 'Learn More',
      link: 'EventActivities',
      isLink: false,
    },
    {
      icon: 'fas fa-user',
      title: 'Student Affair',
      button: 'Learn More',
      link: 'StudentAffairs',
      isLink: false,
    },
  ];

  return (
    <>
      {/* ✅ Cards section (hide kapag path starts with /about) */}
      {!location.pathname.toLowerCase().startsWith('/about') && (
        <section className="uv-section py-5">
          <div className="container d-flex justify-content-center gap-4">
            {cards.map((card, index) => (
              <div className="uv-card text-center" key={index}>
                <div className="uv-icon mb-3">
                  <i className={card.icon}></i>
                </div>
                <h4>{card.title}</h4>

                {card.isLink ? (
                  <Link to={card.link}>
                    <button type="button" className="btn btn-danger mt-2">
                      {card.button}
                    </button>
                  </Link>
                ) : (
                  <a href={card.link} className="btn btn-danger mt-2">
                    {card.button}
                  </a>
                )}
              </div>
            ))}
          </div>
           <div className="py-1">
        <Announcements />
      </div>
        </section>
      
      )}
       

      {/* ✅ Hero Section (always visible) */}
      <section className="hero-section container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h1 className="hero-title">Danao Technological College</h1>
            <h4 className="hero-subtitle">The First College in Danao Bohol</h4>

            <div className="d-flex align-items-center my-3">
              <span className="heart-icon">💚</span>
              <h3 className="hero-slogan mb-0">Be a Visayanian!</h3>
            </div>

            <p className="hero-description">
              Your lifelong partner in shaping your future.
            </p>
            <p className="hero-paragraph">
              Founded in 2017, Danao Technological College is an educational institution located in
              Danao, Bohol, Philippines. It was the first school in the province to attain university status.
            </p>

            <Link to="/About" className="read-more-btn">
              Read More
            </Link>
          </div>

          <div className="col-lg-6 text-center">
            <div className="video-thumbnail">
              <video className="thumbnail-video" controls>
                <source src={videoFile} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ChooseSection;
