// src/pages/Facilities/Facilities.jsx
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Facilities.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from "../../utils/images/is.jpg";
import logo1 from "../../utils/images/crim.jpg";
import logo2 from "../../utils/images/educ2.jpg";
import logo3 from "../../utils/images/tourism.jpg";
import cfmp from "../../utils/images/lib.jpg";
import videoFile from "../../utils/videos/lib.mp4";
import videoIS from "../../utils/videos/is.mp4";
import videoBscrim from "../../utils/videos/crim.mp4";
import videoBstm from "../../utils/images/video.mp4";
import videoBtvted from "../../utils/videos/educ.mp4";
import Buttom from '../Buttom/Buttom';

// Icons for better UX
import { 
  FaArrowLeft, 
  FaBook, 
  FaLaptopCode, 
  FaShieldAlt, 
  FaPlane, 
  FaChalkboardTeacher,
  FaPlay,
  FaPause,
  FaVolumeMute,
  FaVolumeUp
} from "react-icons/fa";

const categories = [
  { id: "back", name: "", icon: <FaArrowLeft /> },
  { id: "LIBRARY", name: "Library", icon: <FaBook /> },
  { id: "BSIS", name: "Information System", icon: <FaLaptopCode /> },
  { id: "BSCRIM", name: "Criminology", icon: <FaShieldAlt /> },
  { id: "BSTM", name: "Tourism", icon: <FaPlane /> },
  { id: "BTVTED", name: "Education", icon: <FaChalkboardTeacher /> }
];

// Enhanced content data with more details
const contentData = {
  LIBRARY: {
    title: "Academic Library & Learning Center",
    description: [
      "Delve into the vibrant world of intellectual growth and academic excellence at our state-of-the-art library facility. We provide a comprehensive collection of resources to support your educational journey.",
      "Explore our extensive collection of books, journals, e-resources, and multimedia materials in a comfortable, technology-enhanced learning environment designed for both individual study and collaborative work."
    ],
    video: videoFile,
    features: ["24/7 Online Resources", "Study Rooms", "Research Assistance", "Digital Archives"]
  },
  BSIS: {
    title: "Bachelor of Science in Information Systems",
    description: [
      "Our BSIS program equips students with essential IT and business skills needed in today's digital economy. Learn to design, implement, and manage information systems that drive organizational success.",
      "The program focuses on system development, database management, networking, and IT project management with hands-on experience in our modern computer laboratories."
    ],
    video: videoIS,
    features: ["Modern Computer Labs", "Industry Software", "Internship Programs", "Certification Prep"]
  },
  BSCRIM: {
    title: "Bachelor of Science in Criminology",
    description: [
      "The BS Criminology program prepares future law enforcement professionals with comprehensive knowledge in criminal justice, forensic science, and public safety.",
      "Students gain practical experience through our crime laboratory, simulation exercises, and field training programs designed to develop competent and ethical criminology professionals."
    ],
    video: videoBscrim,
    features: ["Crime Lab", "Simulation Training", "Firearms Range", "Forensic Equipment"]
  },
  BSTM: {
    title: "Bachelor of Science in Tourism Management",
    description: [
      "BSTM nurtures students to excel in the dynamic hospitality and tourism industries. Our program combines theoretical knowledge with practical experience in various tourism sectors.",
      "Students gain hands-on experience in events management, airline operations, hotel management, and travel services through our industry partnerships and modern training facilities."
    ],
    video: videoBstm,
    features: ["Tourism Lab", "Mock Hotel Setup", "Travel Agency Sim", "Event Planning Space"]
  },
  BTVTED: {
    title: "Bachelor of Technical-Vocational Teacher Education",
    description: [
      "This program prepares future educators specializing in technical-vocational education. Develop the skills to teach various technical subjects and vocational courses effectively.",
      "Focuses on teaching methodologies, curriculum development, educational technology, and hands-on technical skills in specialized workshops and laboratories."
    ],
    video: videoBtvted,
    features: ["Teaching Labs", "Workshop Spaces", "EdTech Tools", "Practice Classrooms"]
  },
};

// Sample facility images
const facilityImages = [
  { id: 1, image: cfmp, title: "Main Library" },
  { id: 2, image: logo, title: "Computer Laboratory" },
  { id: 3, image: logo1, title: "Criminology Laboratory" },
  { id: 4, image: logo3, title: "Tourism Laboratory" },
  { id: 5, image: logo2, title: "BTVTED Laboratory" },
 
];

export default function Facilities() {
  const [activeTab, setActiveTab] = useState("LIBRARY");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [currentVideoSrc, setCurrentVideoSrc] = useState(videoFile);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  // Reset video when tab changes
  useEffect(() => {
    if (activeTab !== "back" && contentData[activeTab]) {
      setCurrentVideoSrc(contentData[activeTab].video);
      setIsVideoPlaying(false);
      
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
        videoRef.current.load(); // Force reload the video
      }
    }
  }, [activeTab]);

  const handleTabClick = (categoryId) => {
    if (categoryId === "back") {
      navigate("/explore");
      return;
    }
    setActiveTab(categoryId);
  };

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.error("Error playing video:", error);
      });
    }
  };

  const handleVideoPause = () => {
    setIsVideoPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleVideoToggle = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        handleVideoPause();
      } else {
        handleVideoPlay();
      }
    }
  };

  const handleVideoClick = () => {
    handleVideoToggle();
  };

  const handlePlaceholderClick = () => {
    handleVideoPlay();
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsVideoMuted(videoRef.current.muted);
    }
  };

  const handleVideoEnded = () => {
    setIsVideoPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  const handleVideoLoad = () => {
    // Video is ready to play
    console.log("Video loaded for:", activeTab);
  };

  const handleVideoError = (e) => {
    console.error("Error loading video:", e);
    console.log("Video path attempted:", currentVideoSrc);
  };

  const currentContent = contentData[activeTab];

  return (
    <div className="facilities-container">
      {/* HEADER SECTION */}
      <header className="facilities-header">
        <div className="header-content">
          <h1 className="main-title">ACADEMIC RESOURCE CENTER</h1>
          <p className="subtitle">Explore Our World-Class Facilities</p>
          <h2 className="section-title">{currentContent?.title}</h2>
        </div>
      </header>

      {/* NAVIGATION TABS */}
      <nav className="facilities-nav">
        <div className="tabs-container">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`nav-tab ${activeTab === category.id ? "active" : ""}`}
              onClick={() => handleTabClick(category.id)}
              aria-current={activeTab === category.id ? "page" : undefined}
            >
              <span className="tab-icon">{category.icon}</span>
              <span className="tab-text">{category.name}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* MAIN CONTENT SECTION */}
      <main className="facilities-content">
        <div className="content-grid">
          {/* TEXT CONTENT */}
          <section className="text-content" aria-labelledby="facility-description">
            <h3 id="facility-description" className="content-section-title">Facility Overview</h3>
            <div className="description-container">
              {currentContent?.description.map((paragraph, index) => (
                <p key={index} className="description-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>
        
          
          </section>

          {/* VIDEO SECTION */}
          <section className="video-content" aria-labelledby="facility-video">
            <h3 id="facility-video" className="content-section-title">Virtual Tour</h3>
            <div className="video-container">
              <div className="video-info">
                <p className="current-video-info">Now showing: <strong>{currentContent?.title}</strong></p>
              </div>
              <div className={`video-wrapper ${isVideoPlaying ? "playing" : ""}`}>
                <video 
                  ref={videoRef}
                  className="facility-video"
                  controls={isVideoPlaying}
                  onPlay={handleVideoPlay}
                  onPause={handleVideoPause}
                  onEnded={handleVideoEnded}
                  onLoadedData={handleVideoLoad}
                  onError={handleVideoError}
                  onClick={handleVideoClick}
                  poster={cfmp}
                  preload="metadata"
                  muted={isVideoMuted}
                  key={activeTab} // This forces React to recreate the video element when tab changes
                >
                  <source src={currentVideoSrc} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                {/* Custom Video Controls */}
                {!isVideoPlaying && (
                  <div className="video-placeholder" onClick={handlePlaceholderClick}>
                    <div className="play-indicator">
                      <div className="play-icon">
                        <FaPlay />
                      </div>
                      <p>Click to play {currentContent?.title} tour</p>
                      <span className="click-hint">Click anywhere on the video to play/pause</span>
                    </div>
                  </div>
                )}

                {/* Custom Control Overlay */}
                {isVideoPlaying && (
                  <div className="custom-controls-overlay" onClick={handleVideoClick}>
                    <div className="control-buttons">
                      <button 
                        className="control-btn play-pause-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVideoToggle();
                        }}
                        aria-label={isVideoPlaying ? "Pause video" : "Play video"}
                      >
                        {isVideoPlaying ? <FaPause /> : <FaPlay />}
                      </button>
                      <button 
                        className="control-btn mute-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMuteToggle();
                        }}
                        aria-label={isVideoMuted ? "Unmute video" : "Mute video"}
                      >
                        {isVideoMuted ? <FaVolumeMute /> : <FaVolumeUp />}
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Video Instructions */}
              <div className="video-instructions">
                <p>💡 <strong>Tip:</strong> Click on the video to play/pause. Use the controls for volume and playback.</p>
                <p>🎬 <strong>Note:</strong> Each program has its own dedicated facility tour video.</p>
              </div>
            </div>
          </section>
        </div>
      </main>


        
        <div className="gallery-grid">
          {facilityImages.map((item) => (
            <article key={item.id} className="gallery-card">
              <div className="card-image-container">
                <img 
                  src={item.image} 
                  alt={item.title}
                  loading="lazy"
                />
                <div className="card-overlay">
                  <h4 className="card-title">{item.title}</h4>
                </div>
              </div>
            </article>
          ))}
        </div>

      {/* BOTTOM COMPONENT */}
      <footer className="facilities-footer">
        <Buttom />
      </footer>
    </div>
  );
}