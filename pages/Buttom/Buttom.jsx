import React from "react";
import "./Buttom.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaFacebookF, FaYoutube } from "react-icons/fa";
import { FaEnvelope, FaGlobe, FaMapMarkerAlt, FaClock, FaPhone, FaInstagram } from "react-icons/fa";


function Buttom() {
  return (
    <footer className="dtc-footer">
      <div className="dtc-container">

        {/* SOCIAL MEDIA */}
        <div className="dtc-column">
          <h3>Connect with us on our social<br/>media platforms</h3>
          <div className="dtc-social-icons">
            <a href="https://www.facebook.com/dtcbohol" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
  <FaInstagram />
</a>

          </div>
        </div>

        {/* SHORTCUT */}
        <div className="dtc-column">
          <h3>Shortcut</h3>
          <ul>
            <li><a href="/about">About Us</a></li>
            {/* <li><a href="/news">News & Events</a></li> */}
            <li><a href="/contact">Contact</a></li>
             <li><a href="/Login">Login</a></li>
          </ul>
        </div>

        {/* CONTACT INFORMATION */}
        <div className="dtc-column">
          <h3>Contact Information</h3>
          <ul className="dtc-contact">
            <li>
              <a href="#">
                <FaEnvelope /> registrar2021dtc@gmail.com
              </a>
            </li>
            {/* <li>
              <a href="https://www.dtc.edu.ph" target="_blank" rel="noreferrer">
                <FaGlobe /> www.dtc.edu.ph
              </a>
            </li> */}
            <li>
              <a href="#" target="_blank" rel="noreferrer">
                <FaMapMarkerAlt /> Poblacion, Danao, Bohol, Philippines
              </a>
            </li>
            <li>
              <FaClock /> 
              <div>
                <p>Office Hours:</p>
                <p>Monday ~ Friday - 8:00 AM ~ 5:00 PM</p>
                <p>NO NOON BREAK</p>
                <p>Saturday - Sunday: Closed</p>
              </div>
            </li>
            <li>
              <a href="tel:+09353464185">
                <FaPhone /> 0915426633
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Buttom;
