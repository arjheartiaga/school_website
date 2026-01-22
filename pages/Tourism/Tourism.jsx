import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Tourism.css";

import schoolLogo from "../../utils/images/logo.jpg";
import bstm from "../../utils/images/bstm.jpg";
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
      image: require("../../utils/images/tourism3.jpg"),
    },
    {
      image: require("../../utils/images/tourism4.jpg"),
    },
    {
      image: require("../../utils/images/tourism5.jpg"),
    },
    {
      image: require("../../utils/images/tourism2.jpg"),
    },
  ];

  return (
    <>
      {/* Header */}
      <div className="bsis-top">
        <img src={schoolLogo} alt="School Logo" className="bsis-side-logo" />

        <div className="bsis-header-text">
          <h1>DANAO TECHNOLOGICAL COLLEGE</h1>
          <h3>BACHELOR OF SCIENCE IN TOURISM MANAGEMENT</h3>
        </div>

        <img src={bstm} alt="BSTM Logo" className="bsis-side-logo" />
      </div>

      {/* Menu with Back Arrow */}
      <div className="horizontal-menu">
        <div className="back-arrow" onClick={handleBackClick} title="Go back">
          ←
        </div>
      </div>

      {/* Gallery */}
      <div className="campus-section">
        <div className="gallery-container">
          {selected === null ? (
            <>
              <h1 className="main-title">Campus Sections</h1>
              <div className="card-grid">
                {cards.map((card, index) => (
                  <div key={index} className="card" onClick={() => setSelected(index)}>
                    <img src={card.image} alt="Section" />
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
                alt="Preview"
                className="details-img"
                onClick={() => setViewImage(cards[selected].image)}
              />
            </div>
          )}
        </div>

        {/* Full Image Viewer */}
        {viewImage && (
          <div className="image-viewer">
            <button className="close-btn" onClick={() => setViewImage(null)}>
              ✖
            </button>
            <img src={viewImage} alt="Full View" />
          </div>
        )}

        <div className="bsis-content">
          {/* Vision and Mission in a single row */}
          <div className="vm-row">
            <div className="vm-box vision-box">
              <h3 className="bsis-block-title">VISION</h3>
              <p>
                To be a leading institution in tourism education, fostering globally
                competitive professionals who contribute to sustainable and innovative
                tourism development.
              </p>
            </div>

            <div className="vm-box mission-box">
              <h3 className="bsis-block-title">MISSION</h3>
              <ul>
                <li>
                  To provide high-quality education and training that equips students
                  with the knowledge, skills, and values necessary for successful
                  careers in tourism.
                </li>
                <li>
                  To engage in research and community service that promote sustainable
                  tourism practices.
                </li>
                <li>
                  To collaborate with industry stakeholders to ensure curriculum
                  relevance and to enhance student employability.
                </li>
              </ul>
            </div>
          </div>

          {/* Goals and Objectives in a single row */}
          <div className="vm-row">
            <div className="vm-box goals-box">
              <h3 className="bsis-block-title">GOALS</h3>
              <ul>
                <li>Educational Excellence</li>
                <li>Sustainable Tourism</li>
                <li>Community Engagement</li>
                <li>Student Development</li>
                <li>Research and Innovation</li>
              </ul>
            </div>

            <div className="vm-box objectives-box">
              <h3 className="bsis-block-title">OBJECTIVES</h3>
              <ul>
                <li>Curriculum Development</li>
                <li>Faculty Development</li>
                <li>Industry Collaboration</li>
                <li>Student Support Services</li>
                <li>Research Initiatives</li>
                <li>Community Service</li>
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

export default VMGO;