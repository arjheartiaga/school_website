import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Education.css";

import schoolLogo from "../../utils/images/logo.jpg";
import btvted from "../../utils/images/btvted.jpg";
import Buttom from "../Buttom/Buttom";
import "bootstrap/dist/css/bootstrap.min.css";

function VMGO() {
  const [selected, setSelected] = useState(null);
  const [viewImage, setViewImage] = useState(null);
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate("/program");
  };

  const cards = [
    {
      image: require("../../utils/images/educ3.jpg"),
    },
    {
      image: require("../../utils/images/educ4.jpg"),
    },
      {
      image: require("../../utils/images/educ2.jpg"),
    },
      {
      image: require("../../utils/images/educ.jpg"),
    },
  ];

  return (
    <>
      {/* Header */}
      <div className="bsis-top">
        <img src={schoolLogo} alt="School Logo" className="bsis-side-logo" />
        <div className="bsis-header-text">
          <h1>DANAO TECHNOLOGICAL COLLEGE</h1>
          <h3>COLLEGE OF TECHNICAL VOCATIONAL TEACHER EDUCATION</h3>
        </div>
        <img src={btvted} alt="BTVTED Logo" className="bsis-side-logo" />
      </div>

      {/* Back Button */}
      <div className="horizontal-menu">
        <div className="back-arrow" onClick={handleBackClick} title="Go back">
          ←
        </div>
      </div>

      {/* Gallery */}
      <div className="gallery-container">
        {selected === null ? (
          <>
            <h1 className="main-title">Campus Sections</h1>
            <div className="card-grid">
              {cards.map((card, index) => (
                <div key={index} className="card" onClick={() => setSelected(index)}>
                  <img src={card.image} alt={`Campus ${index}`} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="details">
            <button className="back-btn" onClick={() => setSelected(null)}>
              ✖
            </button>
            <img
              src={cards[selected].image}
              alt="Preview"
              className="details-img"
              onClick={() => setViewImage(cards[selected].image)}
            />
          </div>
        )}
      </div>

      {/* Fullscreen Image Viewer */}
      {viewImage && (
        <div className="image-viewer">
          <button className="close-btn" onClick={() => setViewImage(null)}>
            ✖
          </button>
          <img src={viewImage} alt="Full Preview" />
        </div>
      )}

      {/* VMGO Section */}
      <div className="campus-section">
        <div className="bsis-wrapper">
          <div className="bsis-content">
            {/* Vision and Mission in Single Row */}
            <div className="vision-mission-row">
              <div className="bsis-block">
                <h3 className="bsis-block-title">VISION</h3>
                <p>
                  The BTVTEd program strives to prepare highly competent and motivated
                  pre-service teachers in technical and vocational education in food
                  service management.
                </p>
              </div>

              <div className="bsis-block">
                <h3 className="bsis-block-title">MISSION</h3>
                <p>
                  To continue to be a premium, regional provider of Tech-Voc Teacher
                  Education by emphasizing contemporary curriculum, experiential learning,
                  and stakeholder engagement.
                </p>
              </div>
            </div>

            {/* Goals and Objectives in Single Row */}
            <div className="goals-objectives-row">
              <div className="bsis-block">
                <h3 className="bsis-block-title">GOALS</h3>
                <ul>
                  <li>Apply principles of leadership in employment and community</li>
                  <li>
                    Apply business principles to the Food and Service industry
                  </li>
                  <li>
                    Demonstrate professional work habits and communication skills
                  </li>
                  <li>
                    Provide high-quality service in diverse settings
                  </li>
                  <li>Analyze and solve problems using critical thinking</li>
                  <li>Showcase HR management skills via portfolio</li>
                </ul>
              </div>

              <div className="bsis-block">
                <h3 className="bsis-block-title">OBJECTIVES</h3>
                <ul>
                  <li>Effective synthesizers of knowledge</li>
                  <li>Develop lifelong learning attitudes</li>
                  <li>Promote human values and ideals</li>
                  <li>Exhibit competence in TLE courses & industry practices</li>
                </ul>
              </div>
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

export default VMGO;