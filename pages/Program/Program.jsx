import React from "react";
import { useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Program.css";
import Buttom from "../Buttom/Buttom";

import school from "../../utils/images/bsis.jpg";
import school1 from "../../utils/images/bscrim.jpg";
import school2 from "../../utils/images/tm.jpg";
import school3 from "../../utils/images/btvted.jpg";

function ProgramOfferings() {
  const location = useLocation();

  const programs = [
    { title: "BACHELOR OF SCIENCE IN INFORMATION SYSTEM", image: school, link: "/Bsis" },
    { title: "BACHELOR OF SCIENCE IN CRIMINOLOGY", image: school1, link: "/Criminology" },
    { title: "BACHELOR OF SCIENCE IN TOURISM MANAGEMENT", image: school2, link: "/Tourism" },
    { title: "BACHELOR IN TECHNICAL VOCATIONAL TEACHER EDUCATION (major in food service management)", image: school3, link: "/Education" }
  ];

  return (
    <section className="program-section">
      <h2 className="program-title">Program Offerings</h2>
      <p className="program-subtitle">
        Enroll NOW in our Future–Forward programs and UNLEASH your creative power!
      </p>

      <div className="programs-grid-container">
        {/* First row with 2 programs */}
        <div className="program-row">
          {programs.slice(0, 2).map((item, index) => (
            <div className="program-card" key={index}>
              <a href={item.link}>
                <div className="image-container">
                  <img src={item.image} alt={item.title} />
                  <div className="image-overlay"></div>
                </div>
                <h3>{item.title}</h3>
              </a>
            </div>
          ))}
        </div>
        
        {/* Second row with 2 programs */}
        <div className="program-row">
          {programs.slice(2, 4).map((item, index) => (
            <div className="program-card" key={index + 2}>
              <a href={item.link}>
                <div className="image-container">
                  <img src={item.image} alt={item.title} />
                  <div className="image-overlay"></div>
                </div>
                <h3>{item.title}</h3>
              </a>
            </div>
          ))}
        </div>
      </div>

      {location.pathname !== "/" && (
        <div className="py-1">
          <Buttom />
        </div>
      )}
    </section>
  );
}

export default ProgramOfferings;