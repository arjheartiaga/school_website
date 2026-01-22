import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Bsis.css";
import leftImage1 from "../../utils/images/is.jpg";
import leftImage2 from "../../utils/images/is2.jpg";
import leftImage3 from "../../utils/images/is3.jpg";
import leftImage4 from "../../utils/images/is4.jpg";
import schoolLogo from "../../utils/images/logo.jpg";
import bsis from "../../utils/images/bsis.jpg";
import Buttom from "../Buttom/Buttom";
import "bootstrap/dist/css/bootstrap.min.css";

const programContent = {
  vision:
    "To be a leading institution in IT education, producing competent and innovative professionals.",
  mission:
    "Provide high-quality IT education fostering critical thinking, innovation, and ethical practices.",
  goals: [
    "Deliver a comprehensive curriculum in IT and business.",
    "Foster a collaborative learning environment.",
    "Promote research and development.",
    "Establish partnerships with industry.",
    "Cultivate a culture of continuous improvement.",
  ],
  objectives: [
    "Equip students with essential IT skills.",
    "Encourage students to engage in innovative projects.",
    "Develop programs and workshops.",
    "Facilitate internships.",
    "Support professional growth of faculty.",
  ],
};

// Gallery
const cards = [
 { image: leftImage1 },
{ image: leftImage2 },
{ image: leftImage3 },
{ image: leftImage4 },
];

function VMGO() {
  const [selected, setSelected] = useState(null);
  const [viewImage, setViewImage] = useState(null);
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate("/program");
  };

  return (
    <>
      {/* Header */}
      <div className="bsis-top">
        <img src={schoolLogo} alt="School Logo" className="bsis-side-logo" />

        <div className="bsis-header-text">
          <h1>DANAO TECHNOLOGICAL COLLEGE</h1>
          <h3>COLLEGE OF COMPUTER STUDIES</h3>
        </div>

        <img src={bsis} alt="BS Logo" className="bsis-side-logo" />
      </div>

      {/* Back Arrow */}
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
                  <img src={card.image} alt="Campus" />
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

      {/* Vision and Mission Side by Side */}
      <div className="bsis-content">
        <div className="vision-mission-row">
          <div className="vision-container">
            <h3 className="vision-title">VISION</h3>
            <p>{programContent.vision}</p>
          </div>

          <div className="mission-container">
            <h3 className="mission-title">MISSION</h3>
            <p>{programContent.mission}</p>
          </div>
        </div>

        {/* Goals and Objectives Side by Side */}
        <div className="goals-objectives-row">
          <div className="goals-container">
            <h3 className="goals-title">GOALS</h3>
            <ul>
              {programContent.goals.map((goal, i) => (
                <li key={i}>{goal}</li>
              ))}
            </ul>
          </div>

          <div className="objectives-container">
            <h3 className="objectives-title">OBJECTIVES</h3>
            <ul>
              {programContent.objectives.map((obj, i) => (
                <li key={i}>{obj}</li>
              ))}
            </ul>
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