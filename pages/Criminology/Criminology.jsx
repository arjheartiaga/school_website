import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Criminology.css";
import schoolLogo from "../../utils/images/logo.jpg";
import bscrim from "../../utils/images/bscrim.jpg";
import Buttom from "../Buttom/Buttom";
import "bootstrap/dist/css/bootstrap.min.css";

function Criminology() {
  const [selected, setSelected] = useState(null);
  const [viewImage, setViewImage] = useState(null);
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate("/program");
  };

  const cards = [
    { image: require("../../utils/images/c1.jpg") },
    { image: require("../../utils/images/c5.jpg") },
    { image: require("../../utils/images/c6.jpg") },
    { image: require("../../utils/images/c7.jpg") },
  ];

  return (
    <>
      {/* Header */}
      <div className="bsis-top">
        <img src={schoolLogo} alt="School Logo" className="bsis-side-logo" />

        <div className="bsis-header-text">
          <h1>DANAO TECHNOLOGICAL COLLEGE</h1>
          <h3>COLLEGE OF CRIMINAL JUSTICE EDUCATION</h3>
        </div>

        <img src={bscrim} alt="BSCRIM Logo" className="bsis-side-logo" />
      </div>

      {/* Back Arrow */}
      <div className="horizontal-menu">
        <div className="back-arrow" onClick={handleBackClick} title="Go back">
          ←
        </div>
      </div>

      {/* Campus Section */}
      <div className="campus-section">
        <div className="gallery-container">
          {selected === null ? (
            <>
              <h1 className="main-title">Campus Sections</h1>
              <div className="card-grid">
                {cards.map((card, index) => (
                  <div key={index} className="card" onClick={() => setSelected(index)}>
                    <img src={card.image} alt="Campus" />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="details">
              <button className="back-btn" onClick={() => setSelected(null)}>
                ←
              </button>

              <img
                src={cards[selected].image}
                alt="Zoom View"
                className="details-img"
                onClick={() => setViewImage(cards[selected].image)}
              />
            </div>
          )}
        </div>

        {/* Fullscreen Viewer */}
        {viewImage && (
          <div className="image-viewer">
            <button className="close-btn" onClick={() => setViewImage(null)}>
              ✖
            </button>
            <img src={viewImage} alt="Full Preview" />
          </div>
        )}

        {/* Vision and Mission in Single Row */}
        <div className="vision-mission-row-container">
          <div className="vision-mission-row">
            <div className="bsis-block">
              <h3 className="bsis-block-title">VISION</h3>
              <p>
                To be a leading institution in criminology education, producing globally competitive,
                ethical, and innovative professionals committed to justice and community service.
              </p>
            </div>

            <div className="bsis-block">
              <h3 className="bsis-block-title">MISSION</h3>
              <p>
                To provide quality criminology education that promotes competency, research,
                professionalism, and ethical responsibility in the criminal justice field.
              </p>
            </div>
          </div>
        </div>

        {/* Goals and Objectives in Single Row */}
        <div className="goals-objectives-row-container">
          <div className="goals-objectives-row">
            <div className="bsis-block">
              <h3 className="bsis-block-title">GOALS</h3>
              <ul>
                <li>Academic Excellence</li>
                <li>Professional Development</li>
                <li>Ethical Leadership</li>
                <li>Community Engagement</li>
                <li>Lifelong Learning</li>
              </ul>
            </div>

            <div className="bsis-block">
              <h3 className="bsis-block-title">OBJECTIVES</h3>
              <ul>
                <li>Enhance academic curriculum</li>
                <li>Hands-on training and real-world exposure</li>
                <li>Promote ethics & integrity</li>
                <li>Support research activities</li>
                <li>Industry partnerships</li>
                <li>Continuous program improvement</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="py-1">
        <Buttom />
      </div>
    </>
  );
}

export default Criminology;