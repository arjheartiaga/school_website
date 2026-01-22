import React, { useState, useEffect } from 'react';
import './Bstm.css';
import Buttom from "../Buttom/Buttom";

// ============ STEP 1: IMPORT YOUR IMAGES HERE ============
// Existing images
import is2 from '../../utils/images/is2.jpg';
import is4 from '../../utils/images/is4.jpg';
// ============ ADD NEW IMAGES BELOW ============
// Example: Uncomment and add your new images
import is from '../../utils/images/is.jpg';
import is3 from '../../utils/images/is3.jpg';
// import is7 from '../../utils/images/is7.jpg';  // Your fifth picture

const BSTourismProgram = () => {
  const [activeTab, setActiveTab] = useState('description');
  const [expandedYear, setExpandedYear] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const programData = {
    name: 'Bachelor of Science in Tourism Management (BSTM)',
    code: 'BSTM',
    duration: '4 years',
    totalUnits: '156 units',
    description: 'A comprehensive program designed to develop professionals with the necessary knowledge, skills, and values to excel in the dynamic tourism industry. This program focuses on tourism planning, development, marketing, and management, preparing students for leadership roles in various sectors including hospitality, travel, events, and destination management.',
  };

  // ============ STEP 2: ADD YOUR NEW PICTURES TO THIS ARRAY ============
  const facilitiesSlides = [
    // Existing slides
    {
      id: 1,
      image: is,
      title: 'Networking Laboratory',
      description: 'State-of-the-art networking lab with Cisco routers, switches, and firewall systems for hands-on training.'
    },
    {
      id: 2,
      image: is2,
      title: 'Systems Development Lab',
      description: 'Modern computer lab equipped with the latest software development tools and collaborative workstations.'
    },
    {
      id: 3,
      image: is3,
      title: 'Database Server Room',
      description: 'Secure server room with enterprise-grade database servers and storage systems for data management projects.'
    },
    {
      id: 4,
      image: is4,
      title: 'Information Systems Classroom',
      description: 'Smart classroom with multimedia facilities for interactive lectures and presentations.'
    },
    /* ============ ADD NEW SLIDES BELOW THIS LINE ============
    {
      id: 5,
      image: is5,
      title: 'Programming Laboratory',
      description: 'Specialized lab for software development and coding exercises with modern IDEs and debugging tools.'
    },
    
    {
      id: 6,
      image: is6,
      title: 'Database Laboratory',
      description: 'Lab dedicated to database management systems, SQL queries, and data analytics projects.'
    },
    
    {
      id: 7,
      image: is7,
      title: 'Multimedia Studio',
      description: 'Creative space equipped with graphic design software, video editing stations, and audio recording equipment.'
    },
    */
  ];

  // ============ AUTO-SLIDESHOW FEATURE ============
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Changes slide every 5 seconds
    
    return () => clearInterval(interval);
  }, [currentSlide]);

  // ============ HANDLE MISSING IMAGES ============
  const handleImageError = (e, title) => {
    e.target.onerror = null; // Prevent infinite loop
    e.target.src = `https://via.placeholder.com/800x400/1a2a6c/ffffff?text=${encodeURIComponent(title || 'BSIS Facility')}`;
  };

  // Navigation functions for slideshow
  const nextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % facilitiesSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide - 1 + facilitiesSlides.length) % facilitiesSlides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const toggleYear = (yearIndex) => {
    if (expandedYear === yearIndex) {
      setExpandedYear(null);
    } else {
      setExpandedYear(yearIndex);
    }
  };

  const curriculumData = {
    effectiveYear: '2025-2026',
    years: [
      {
        year: 'FIRST YEAR',
        semesters: [
          {
            semester: 'FIRST SEMESTER',
            totalUnits: { lec: 23, lab: 2, total: 25 },
            subjects: [
              { code: 'GE101', title: 'Purposive Communication (speech)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE102', title: 'Reading in Philippine History', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE103', title: 'Mathematics in the Modern World', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'THC1', title: 'Tourism & Hospitality 1', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'THC2', title: 'Risk Management as Applied to Safety, Security and Sanitation', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'COMP1', title: 'Computer 1', lec: 1, lab: 2, total: 3, prereq: '' },
              { code: 'PATHFIT1', title: 'PATH-Fit1', lec: 2, lab: 0, total: 2, prereq: '' },
              { code: 'NSTP1', title: 'ROTC (male), CWTS (female)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PES', title: 'Review of DTC Student Handbook', lec: 2, lab: 0, total: 2, prereq: '' }
            ]
          },
          {
            semester: 'SECOND SEMESTER',
            totalUnits: { lec: 23, lab: 2, total: 25 },
            subjects: [
              { code: 'TPC1', title: 'Global Tourism, Geography & Culture', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'THC3', title: 'Tourism and Hospitality Service Quality Management', lec: 3, lab: 0, total: 3, prereq: 'THC1, THC2' },
              { code: 'THC4', title: 'Philippine Tourism, Geography and Culture', lec: 3, lab: 0, total: 3, prereq: 'THC1, THC2' },
              { code: 'THC5', title: 'Tourism & Hospitality 2', lec: 3, lab: 0, total: 3, prereq: 'THC1, THC2' },
              { code: 'TPC1', title: 'Tour and Travel Management', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE105', title: 'Science, Technology and Society', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PATHFIT2', title: 'PATH-Fit2', lec: 2, lab: 0, total: 2, prereq: 'PATHFIT1' },
              { code: 'NSTP2', title: 'ROTC (male), CWTS (female)', lec: 3, lab: 0, total: 3, prereq: 'NSTP1' }
            ]
          }
        ]
      },
      {
        year: 'SECOND YEAR',
        semesters: [
          {
            semester: 'FIRST SEMESTER',
            totalUnits: { lec: 20, lab: 0, total: 20 },
            subjects: [
              { code: 'GE106', title: 'Ethics', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE107', title: 'The Contemporary World', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TPC2', title: 'Applied Bus Tools and Technologies (GDS) with Lab (TPC)', lec: 3, lab: 0, total: 3, prereq: 'TPC1' },
              { code: 'TPC3', title: 'Sustainable Tourism', lec: 3, lab: 0, total: 3, prereq: 'TPC1' },
              { code: 'TMPE1', title: 'Agri-Tourism', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'BME1', title: 'Operation Management in Tourism Management Industry', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PATHFIT3', title: 'PATH-Fit 3', lec: 2, lab: 0, total: 2, prereq: 'PATH-Fit2' }
            ]
          },
          {
            semester: 'SECOND SEMESTER',
            totalUnits: { lec: 22, lab: 0, total: 22 },
            subjects: [
              { code: 'GE108', title: 'Art Appreciation', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE109', title: 'Life and Works of Rizal', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE110', title: 'Arts and Humanities (Elective)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TPC5', title: 'Tourism Policy Planning and Development', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'THC5', title: 'Macro Perspective of Tourism and Hospitality', lec: 3, lab: 0, total: 3, prereq: 'TPC4' },
              { code: 'THC6', title: 'Professional Development and Applied Ethics', lec: 3, lab: 0, total: 3, prereq: 'THC4' },
              { code: 'TMPE2', title: 'Ecotourism Management', lec: 3, lab: 0, total: 3, prereq: 'THC4' },
              { code: 'PATHFIT4', title: 'PATH-Fit 4', lec: 2, lab: 0, total: 2, prereq: 'PATHFIT3' }
            ]
          }
        ]
      },
      {
        year: 'THIRD YEAR',
        semesters: [
          {
            semester: 'FIRST SEMESTER',
            totalUnits: { lec: 18, lab: 0, total: 18 },
            subjects: [
              { code: 'GE111', title: 'Social Sciences and Philosophy (Elective)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE112', title: 'Mathematics, Science and Technology (Elective)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TPC6', title: 'Foreign Language 1', lec: 3, lab: 0, total: 3, prereq: 'TPC5' },
              { code: 'THC7', title: 'Multicultural Diversity in Workplace for the Tourism Professional', lec: 3, lab: 0, total: 3, prereq: 'THC6' },
              { code: 'THC8', title: 'Tourism and Hospitality Marketing', lec: 3, lab: 0, total: 3, prereq: 'THC6' },
              { code: 'TMPE3', title: 'Tourism and Environment', lec: 3, lab: 0, total: 3, prereq: '' }
            ]
          },
          {
            semester: 'SECOND SEMESTER',
            totalUnits: { lec: 15, lab: 0, total: 15 },
            subjects: [
              { code: 'BME2', title: 'Strategic Management & Total Quality Management in Tourism Management', lec: 3, lab: 0, total: 3, prereq: 'BME1' },
              { code: 'TMPE4', title: 'Travel Writing and Photography', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TPC7', title: 'Foreign Language 2', lec: 3, lab: 0, total: 3, prereq: 'TPC6' },
              { code: 'TPC8.1', title: 'Research 1 in Tourism', lec: 3, lab: 0, total: 3, prereq: '3rd Year Standing' },
              { code: 'THC9', title: 'Micro Perspective of Tourism and Hospitality', lec: 3, lab: 0, total: 3, prereq: 'THC8' }
            ]
          }
        ]
      },
      {
        year: 'FOURTH YEAR',
        semesters: [
          {
            semester: 'FIRST SEMESTER',
            totalUnits: { lec: 13, lab: 2, total: 15 },
            subjects: [
              { code: 'TMPE5', title: 'Medical and Wellness Tourism', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TPC8.2', title: 'Research 2 in Tourism', lec: 3, lab: 0, total: 3, prereq: '4TH Year Standing' },
              { code: 'TPC9', title: 'Applied Business Tools and Technologies in Tourism', lec: 2, lab: 1, total: 3, prereq: '4TH Year Standing' },
              { code: 'TPC10', title: 'Introduction to Meetings Incentives and Events Management', lec: 2, lab: 1, total: 3, prereq: '4TH Year Standing' },
              { code: 'THC10', title: 'Entrepreneurship in Tourism and Hospitality', lec: 3, lab: 0, total: 3, prereq: '' }
            ]
          },
          {
            semester: 'SECOND SEMESTER',
            totalUnits: { lec: 0, lab: 6, total: 6 },
            subjects: [
              { code: '', title: 'Practicum', lec: 0, lab: 6, total: 6, prereq: '4TH Year Standing' }
            ]
          }
        ]
      }
    ],
    summary: {
      groups: [
        { name: 'I. General Education', units: '51' },
        { name: 'II. Common Courses', units: '18' },
        { name: 'III. Professional Courses', units: '48' },
        { name: 'IV. Professional Electives', units: '15' },
        { name: 'V. Additional Math Requirements', units: '6' },
        { name: 'VI. PE', units: '8' },
        { name: 'VII. NSTP', units: '6' },
        { name: 'VIII. Institutional', units: '4' }
      ],
      electives: [
        'Tourism Marketing Specialization',
        'Events Management',
        'Heritage Tourism',
        'Sustainable Tourism Practices',
        'Hospitality Management'
      ],
      totalUnits: '156'
    }
  };

  const careerOpportunities = {
    title: 'Career Opportunities for BSTM Graduates',
    careers: [
      {
        position: 'Tourism Officer/Coordinator',
        description: 'Plan, develop, and implement tourism programs and promotions for government agencies, local government units, or tourism organizations.',
        examples: 'Department of Tourism, Provincial Tourism Offices, City Tourism Councils',
        industries: 'Government, Tourism Organizations, Destination Marketing'
      },
      {
        position: 'Travel Agency Manager',
        description: 'Oversee travel agency operations, develop tour packages, manage bookings, and ensure customer satisfaction in travel arrangements.',
        examples: 'Rajah Travel, Pan Pacific Travel, Travel Warehouse',
        industries: 'Travel and Tour Operations, Corporate Travel, Leisure Travel'
      },
      {
        position: 'Hotel/Restaurant Manager',
        description: 'Manage daily operations of hospitality establishments, oversee staff, ensure quality service, and maintain profitability.',
        examples: 'Marriott Hotels, Shangri-La, Solaire Resort & Casino',
        industries: 'Hospitality, Accommodation, Food and Beverage'
      },
      {
        position: 'Events Manager',
        description: 'Plan, organize, and execute various events including conferences, conventions, meetings, and special events.',
        examples: 'Asian Exhibitions Global, Worldbex Services International',
        industries: 'Events Management, MICE Industry, Corporate Events'
      },
      {
        position: 'Tour Guide',
        description: 'Lead and educate tourists on tours, provide information about destinations, and ensure enjoyable travel experiences.',
        examples: 'Local tour operators, Heritage tours, Adventure travel companies',
        industries: 'Tour Operations, Heritage Tourism, Ecotourism'
      },
      {
        position: 'Airline Customer Service Agent',
        description: 'Assist passengers with check-in, boarding, baggage handling, and provide information about flights and services.',
        examples: 'Philippine Airlines, Cebu Pacific, AirAsia',
        industries: 'Aviation, Airline Operations, Airport Services'
      }
    ],
    additionalRoles: [
      'Cruise Ship Staff',
      'Resort Supervisor',
      'Tourism Researcher',
      'Travel Writer/Blogger',
      'Destination Marketing Specialist',
      'Tourism Consultant',
      'Cultural Heritage Officer',
      'Ecotourism Coordinator',
      'Travel Technology Specialist',
      'MICE Coordinator',
      'Tour Package Developer',
      'Hospitality Trainer',
      'Tourism Policy Analyst',
      'Visitor Services Manager',
      'Tourism Entrepreneur'
    ]
  };

  const bstmAdmission = {
    title: 'Admission Requirements for BSTM (Bachelor of Science in Tourism Management)',
    requirements: [
      'Graduating senior high school student (any strand) or equivalent',
      'Minimum GPA of 80% or its equivalent',
      'Pass the college entrance examination',
      'Pass the interview conducted by the Tourism Department',
      'Good moral character certified by the previous school',
      'Interest in tourism, hospitality, and cultural exchange'
    ],
    documents: [
      'Original and photocopy of Form 138/137 (High School Report Card)',
      'Certificate of Good Moral Character',
      'NSO/PSA Birth Certificate (original and photocopy)',
      'Two (2) recent 2x2 colored ID pictures',
      'Medical Certificate (fit to study)',
      'Transcript of Records (for transferees)',
      'Honorable Dismissal (for transferees)',
      'Valid ID of parents/guardian'
    ],
    process: [
      'Submit complete requirements to the Registrar\'s Office',
      'Fill out the application form',
      'Take the entrance examination',
      'Attend the interview with the Tourism Department panel',
      'Wait for the admission results (usually within 1-2 weeks)',
      'Complete the enrollment process upon acceptance',
      'Attend the mandatory orientation program'
    ],
    skills: [
      'Good communication skills in English and Filipino',
      'Customer service orientation',
      'Cultural awareness and sensitivity',
      'Basic computer literacy',
      'Problem-solving abilities',
      'Teamwork and collaboration skills',
      'Adaptability and flexibility',
      'Willingness to work in shifts and holidays'
    ]
  };

  return (
    <div className="bstm-program">
      {/* Hero Section */}
      <div className="program-hero">
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              <h1 className="program-title">{programData.name}</h1>
              <p className="program-tagline">Shaping the Future of Tourism and Hospitality</p>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">{programData.duration}</span>
                  <span className="stat-label">Duration</span>
                </div>
                <div className="stat">
                  <span className="stat-number">{programData.totalUnits}</span>
                  <span className="stat-label">Total Units</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container main-content">
        {/* Navigation Tabs */}
        <div className="program-tabs">
          <button className={`tab ${activeTab === 'description' ? 'active' : ''}`} onClick={() => setActiveTab('description')}>
            <i className="fas fa-info-circle"></i>
            Description
          </button>
          <button className={`tab ${activeTab === 'curriculum' ? 'active' : ''}`} onClick={() => setActiveTab('curriculum')}>
            <i className="fas fa-book"></i>
            Curriculum
          </button>
          <button className={`tab ${activeTab === 'careers' ? 'active' : ''}`} onClick={() => setActiveTab('careers')}>
            <i className="fas fa-briefcase"></i>
            Careers
          </button>
          <button className={`tab ${activeTab === 'facilities' ? 'active' : ''}`} onClick={() => setActiveTab('facilities')}>
            <i className="fas fa-building"></i>
            Facilities
          </button>
          <button className={`tab ${activeTab === 'faculty' ? 'active' : ''}`} onClick={() => setActiveTab('faculty')}>
            <i className="fas fa-chalkboard-teacher"></i>
            Faculty
          </button>
          <button className={`tab ${activeTab === 'admission' ? 'active' : ''}`} onClick={() => setActiveTab('admission')}>
            <i className="fas fa-clipboard-list"></i>
            Admission
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Description Tab */}
          {activeTab === 'description' && (
            <div className="description-content">
              <h2>Program Description</h2>
              <p>{programData.description}</p>
            </div>
          )}

          {/* Curriculum Tab */}
          {activeTab === 'curriculum' && (
            <div className="curriculum-content">
              <div className="curriculum-header">
                <h2>BSTM Curriculum</h2>
                <div className="effective-year">
                  Effective Academic Year: {curriculumData.effectiveYear}
                </div>
              </div>

              {/* Curriculum Years */}
              <div className="curriculum-years">
                {curriculumData.years.map((yearData, yearIndex) => (
                  <div key={yearIndex} className="curriculum-year">
                    <div 
                      className="year-header"
                      onClick={() => toggleYear(yearIndex)}
                    >
                      <h3>{yearData.year}</h3>
                      <i className={`fas fa-chevron-${expandedYear === yearIndex ? 'up' : 'down'}`}></i>
                    </div>
                    
                    {expandedYear === yearIndex && (
                      <div className="year-content">
                        {yearData.semesters.map((semester, semIndex) => (
                          <div key={semIndex} className="semester-section">
                            <h4>{semester.semester}</h4>
                            
                            <div className="subjects-table">
                              <table>
                                <thead>
                                  <tr>
                                    <th>Subject Code</th>
                                    <th>Descriptive Title</th>
                                    <th>LEC</th>
                                    <th>LAB</th>
                                    <th>TOTAL</th>
                                    <th>PRE-REQUISITE</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {semester.subjects.map((subject, subIndex) => (
                                    <tr key={subIndex}>
                                      <td className="subject-code">{subject.code}</td>
                                      <td className="subject-title">{subject.title}</td>
                                      <td className="subject-lec">{subject.lec}</td>
                                      <td className="subject-lab">{subject.lab}</td>
                                      <td className="subject-total">{subject.total}</td>
                                      <td className="subject-prereq">{subject.prereq}</td>
                                    </tr>
                                  ))}
                                </tbody>
                                <tfoot>
                                  <tr>
                                    <td colSpan="2" className="total-label">Total Units</td>
                                    <td className="total-lec">{semester.totalUnits.lec}</td>
                                    <td className="total-lab">{semester.totalUnits.lab}</td>
                                    <td className="total-total">{semester.totalUnits.total}</td>
                                    <td></td>
                                  </tr>
                                </tfoot>
                              </table>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Summary of Units */}
              <div className="summary-section">
                <h3>SUMMARY OF UNITS</h3>
                <div className="summary-content">
                  <div className="summary-groups">
                    <h4>Subject Group</h4>
                    <ul>
                      {curriculumData.summary.groups.map((group, index) => (
                        <li key={index}>
                          <span className="group-name">{group.name}</span>
                          <span className="group-units">{group.units}</span>
                        </li>
                      ))}
                      <li className="total-row">
                        <span className="group-name"><strong>Total units</strong></span>
                        <span className="group-units"><strong>{curriculumData.summary.totalUnits} units</strong></span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="summary-electives">
                    <h4>Tourism Management Elective Courses</h4>
                    <ul>
                      {curriculumData.summary.electives.map((elective, index) => (
                        <li key={index}>{elective}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Prepared by section */}
              <div className="signature-section">
                <div className="signature">
                  <div className="signature-title">Prepared by:</div>
                  <div className="signature-name">JAMES NICHOLAS BESINGA</div>
                  <div className="signature-position">College Department Head, College of Computer Studies</div>
                </div>
                
                <div className="signature">
                  <div className="signature-title">Noted by:</div>
                  <div className="signature-name">MARYNOL VIRGIE P. LOFRANCO</div>
                  <div className="signature-position">College Registrar</div>
                </div>
                
                <div className="signature">
                  <div className="signature-title">Approved by:</div>
                  <div className="signature-name">DR. ARNEL B. QUIÑO, PhD</div>
                  <div className="signature-position">College President</div>
                </div>
              </div>
            </div>
          )}

          {/* Careers Tab */}
          {activeTab === 'careers' && (
            <div className="careers-content">
              <h2>{careerOpportunities.title}</h2>
              
              <div className="careers-list">
                {careerOpportunities.careers.map((career, index) => (
                  <div key={index} className="career-card">
                    <div className="career-header">
                      <h3>{career.position}</h3>
                    </div>
                    <div className="career-body">
                      <p className="career-description">{career.description}</p>
                      <div className="career-details">
                        <div className="detail">
                          <strong>Example Companies:</strong>
                          <p>{career.examples}</p>
                        </div>
                        <div className="detail">
                          <strong>Industries:</strong>
                          <p>{career.industries}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="additional-roles">
                <h3>Additional Career Roles</h3>
                <div className="roles-list">
                  {careerOpportunities.additionalRoles.map((role, index) => (
                    <span key={index} className="role-tag">{role}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Facilities Tab */}
          {activeTab === 'facilities' && (
            <div className="facilities-content">
              <h2>BSTM Program Facilities</h2>
              <p className="facilities-description">
                Our BSTM program provides state-of-the-art facilities designed to enhance learning and practical experience. 
                Explore our modern laboratories, collaborative spaces, and specialized equipment through our facility tour.
              </p>
              
              {/* Slideshow Container */}
              <div className="facilities-slideshow">
                <div className="slideshow-container">
                  {/* Main Slide */}
                  <div className="slide-wrapper">
                    <div className="slide-main">
                      <img 
                        src={facilitiesSlides[currentSlide].image} 
                        alt={facilitiesSlides[currentSlide].title}
                        className="slide-image"
                        onError={(e) => handleImageError(e, facilitiesSlides[currentSlide].title)}
                      />
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <button className="slide-nav prev" onClick={prevSlide}>
                    <i className="fas fa-chevron-left"></i>
                  </button>
                  <button className="slide-nav next" onClick={nextSlide}>
                    <i className="fas fa-chevron-right"></i>
                  </button>

                  {/* Slide Indicators */}
                  <div className="slide-indicators">
                    {facilitiesSlides.map((_, index) => (
                      <button
                        key={index}
                        className={`indicator ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>

                  {/* Slide Counter */}
                  <div className="slide-counter">
                    {currentSlide + 1} / {facilitiesSlides.length}
                  </div>
                </div>
              </div>

              {/* Facilities Features */}
              <div className="facilities-features">
                <h3>Key Features of Our BSTM Facilities</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-server"></i>
                    </div>
                    <h4>Server Infrastructure</h4>
                    <p>Enterprise-grade servers for database management, web hosting, and cloud computing practice</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-network-wired"></i>
                    </div>
                    <h4>Network Systems</h4>
                    <p>Cisco networking equipment for hands-on training in network administration and security</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-database"></i>
                    </div>
                    <h4>Database Systems</h4>
                    <p>Oracle, MySQL, and MongoDB setups for comprehensive database management training</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-code"></i>
                    </div>
                    <h4>Development Tools</h4>
                    <p>Latest IDEs, version control systems, and project management software for software development</p>
                  </div>
                </div>
              </div>

              {/* Additional Facilities Info */}
              <div className="facilities-info">
                <h3>BSTM Laboratory Access and Usage</h3>
                <ul className="facility-list">
                  <li>
                    <i className="fas fa-clock"></i>
                    <span><strong>Extended Hours:</strong> Monday to Saturday, 7:00 AM - 10:00 PM</span>
                  </li>
                  <li>
                    <i className="fas fa-laptop-code"></i>
                    <span><strong>Specialized Software:</strong> Access to enterprise software for system analysis and design projects</span>
                  </li>
                  <li>
                    <i className="fas fa-user-tie"></i>
                    <span><strong>Industry Mentors:</strong> Regular sessions with IT professionals and system analysts</span>
                  </li>
                  <li>
                    <i className="fas fa-project-diagram"></i>
                    <span><strong>Project Spaces:</strong> Dedicated areas for capstone projects and system development</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Faculty Tab */}
{activeTab === 'faculty' && (
  <div className="faculty-content">
    <h2>BSTM Faculty</h2>
    <p className="faculty-description">Meet our distinguished BSTM (Bachelor of Science in Tourism Management) faculty members who bring extensive industry experience and academic expertise to shape the next generation of tourism professionals.</p>
    
    <div className="faculty-list">
      {/* Professor 1 */}
      <div className="faculty-card">
        <div className="faculty-header">
          <h3>Ruel S Villamor</h3>
          <p className="faculty-position">Department Chair, Tourism Management</p>
        </div>
        <div className="faculty-body">
          <div className="faculty-details">
            <div className="detail">
              <strong>Education:</strong>
              <p>Ph.D. in Hospitality and Tourism Management, University of the Philippines; Master of Tourism Management, University of Santo Tomas; BS Tourism Management, Philippine Women's University</p>
            </div>
            <div className="detail">
              <strong>Expertise:</strong>
              <div className="expertise-tags">
                <span className="expertise-tag">Tourism Planning</span>
                <span className="expertise-tag">Sustainable Tourism</span>
                <span className="expertise-tag">Hospitality Management</span>
                <span className="expertise-tag">Tourism Marketing</span>
                <span className="expertise-tag">Destination Management</span>
              </div>
            </div>
            <div className="detail">
              <strong>Experience:</strong>
              <p>20+ years in tourism education, former Tourism Operations Manager at a leading hotel chain, consultant for UNESCO World Heritage Sites development, published researcher in international tourism journals, active member of Philippine Association of Tourism Educators (PATE).</p>
            </div>
          </div>
        </div>
      </div>

      {/* Professor 2 */}
      <div className="faculty-card">
        <div className="faculty-header">
          <h3>Mary Jane Cepedoza</h3>
          <p className="faculty-position">Associate Professor, Tourism Management</p>
        </div>
        <div className="faculty-body">
          <div className="faculty-details">
            <div className="detail">
              <strong>Education:</strong>
              <p>Master of Science in Tourism Development, De La Salle University; BS Tourism Management cum laude, University of the Philippines; Certified Tourism Professional (CTP), International Air Transport Association (IATA) Certified</p>
            </div>
            <div className="detail">
              <strong>Expertise:</strong>
              <div className="expertise-tags">
                <span className="expertise-tag">Tour Operations</span>
                <span className="expertise-tag">Airline Management</span>
                <span className="expertise-tag">Event Tourism</span>
                <span className="expertise-tag">Cultural Tourism</span>
                <span className="expertise-tag">Travel Agency Management</span>
              </div>
            </div>
            <div className="detail">
              <strong>Experience:</strong>
              <p>15 years in tourism education and industry, former Senior Travel Consultant for an international travel agency, trained 500+ students for airline and cruise line positions, developed community-based tourism projects, recipient of "Outstanding Tourism Educator" award 2022.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}

         {/* Admission Tab */}
          {activeTab === 'admission' && (
            <div className="admission-content">
              <h2>{bstmAdmission.title}</h2>
              
              <div className="admission-section">
                <h3>Basic Requirements</h3>
                <ul className="requirements-list">
                  {bstmAdmission.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className="admission-section">
                <h3>Required Documents</h3>
                <ul className="documents-list">
                  {bstmAdmission.documents.map((doc, index) => (
                    <li key={index}>{doc}</li>
                  ))}
                </ul>
              </div>

              <div className="admission-section">
                <h3>Admission Process</h3>
                <ol className="process-list">
                  {bstmAdmission.process.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="admission-section">
                <h3>Additional Skills & Attributes</h3>
                <ul className="requirements-list">
                  {bstmAdmission.skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))}
                </ul>
              </div>

              <div className="admission-note">
                <p><strong>Note:</strong> Requirements may vary depending on the specific policies of the educational institution. Please contact the Admissions Office for the most current and detailed information.</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="py-1">
          <Buttom />
        </div>
      </div>
    </div>
  );
};

export default BSTourismProgram;