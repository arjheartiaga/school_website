import React, { useState, useEffect } from 'react';
import './Educ.css';
import Buttom from "../Buttom/Buttom";

// ============ STEP 1: IMPORT YOUR IMAGES HERE ============
// Existing images
import foodLab1 from '../../utils/images/educ.jpg';
import foodLab2 from '../../utils/images/educ2.jpg';

// ============ ADD NEW IMAGES BELOW ============
// Example: Uncomment and add your new images
import kitchen1 from '../../utils/images/educ3.jpg';
import kitchen2 from '../../utils/images/educ4.jpg';
// import restaurantSim from '../../utils/images/restaurant-sim.jpg';  // Your fifth picture

const BTVTEDProgram = () => {
  const [activeTab, setActiveTab] = useState('description');
  const [expandedYear, setExpandedYear] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const programData = {
    name: 'BACHELOR OF TECHNICAL-VOCATIONAL TEACHER EDUCATION (BTVTEd)',
    major: 'FOOD AND SERVICE MANAGEMENT',
    effective: 'AY 2025-2026',
    totalUnits: '177 units',
    description: 'A specialized program designed to develop competent and effective teachers in technical-vocational education with a major in Food and Service Management. This program equips students with both pedagogical skills and technical expertise to teach various vocational subjects in secondary and tertiary levels, focusing on hands-on training, industry-relevant skills, and educational methodologies for technical-vocational instruction.'
  };

  // ============ STEP 2: ADD YOUR NEW PICTURES TO THIS ARRAY ============
  const facilitiesSlides = [
    // Existing slides
    {
      id: 1,
      image: foodLab1,
      title: 'Commercial Kitchen',
      description: 'State-of-the-art commercial kitchen equipped with professional-grade appliances for hands-on culinary training.'
    },
    {
      id: 2,
      image: kitchen1,
      title: 'Baking Laboratory',
      description: 'Specialized baking lab with industrial ovens, mixers, and pastry stations for baking and pastry arts education.'
    },
    {
      id: 3,
      image: foodLab2,
      title: 'Food Science Laboratory',
      description: 'Modern laboratory for food analysis, quality control, and nutritional assessment experiments.'
    },
    {
      id: 4,
      image: kitchen2,
      title: 'Demonstration Kitchen',
      description: 'Interactive teaching kitchen with overhead mirrors and video recording capabilities for instructional purposes.'
    },
   /* {
      id: 5,
      image: restaurantSim,
      title: 'Restaurant Simulation Area',
      description: 'Full-scale restaurant simulation with front and back of house operations for practical training.'
    },
    
    // ============ ADD NEW SLIDES BELOW THIS LINE ============
    /*
    // Example 1: Food Safety Lab
    {
      id: 6,
      image: foodSafetyLab,
      title: 'Food Safety Laboratory',
      description: 'Lab dedicated to microbiological testing and food safety protocol implementation.'
    },
    
    // Example 2: Beverage Laboratory
    {
      id: 7,
      image: beverageLab,
      title: 'Beverage Laboratory',
      description: 'Specialized area for beverage preparation, mixology, and bar management training.'
    },
    
    // Example 3: Sensory Evaluation Room
    {
      id: 8,
      image: sensoryRoom,
      title: 'Sensory Evaluation Room',
      description: 'Controlled environment for food tasting, sensory analysis, and product development.'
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
    e.target.src = `https://via.placeholder.com/800x400/8B4513/ffffff?text=${encodeURIComponent(title || 'Food Service Facility')}`;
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
    effectiveYear: 'AY 2025-2026',
    years: [
      {
        year: 'First Year',
        semesters: [
          {
            semester: '1st Semester',
            subjects: [
              { code: 'GE101', title: 'Purposive Communication', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE102', title: 'Reading in the Philippine History', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE103', title: 'Mathematics in the Modern World', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE104', title: 'Understanding the Self with Mental Health', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE105', title: 'Science, Technology & Society', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE106', title: 'Ethics with Peace Education Studies', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE107', title: 'The Contemporary World with Indigenous People Studies', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PATHFIT1', title: 'Movement Competency Training', lec: 2, lab: 0, total: 2, prereq: '' },
              { code: 'PES1', title: 'Review of DTC Student Handbook', lec: 2, lab: 0, total: 2, prereq: '' },
              { code: 'NSTP1', title: 'CWTS', lec: 3, lab: 0, total: 3, prereq: '' }
            ],
            totalUnits: { lec: 28, lab: 0, total: 28 }
          },
          {
            semester: '2nd Semester',
            subjects: [
              { code: 'GE108', title: 'Art Appreciation', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE109', title: 'Life and Works of Rizal', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE110', title: 'Arts and Humanities (Philippine Popular Culture)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE111', title: 'Social Sciences and Philosophy (Gender and Society)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE112', title: 'Mathematics, Science and Technology (Living in IT Era)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC1', title: 'The Child and Adolescent Learner and Learning Principles', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC2', title: 'The Teaching Profession', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PATH-FIT2', title: 'Physical Activities Towards Health and Fitness 2 (Dance)', lec: 2, lab: 0, total: 2, prereq: '' },
              { code: 'PES2', title: 'Values Education', lec: 2, lab: 0, total: 2, prereq: '' },
              { code: 'NSTP2', title: 'ROTC (male), CWTS (female)', lec: 3, lab: 0, total: 3, prereq: '' }
            ],
            totalUnits: { lec: 26, lab: 0, total: 28 }
          }
        ]
      },
      {
        year: 'Second Year',
        semesters: [
          {
            semester: '1st Semester',
            subjects: [
              { code: 'EDUC3', title: 'Facilitating Learner-Centered Teaching Approaches with Emphasis on Trainers Methodology I', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC4', title: 'Technology for Teaching and Learning I', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC5', title: 'Building and Enhancing New Literacies Across the Curriculum with Emphasis on the 21st Century Skills', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC6', title: 'The Andragogy of Learning Including Principles of Trainers Methodology I', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC7', title: 'Assessment in Learning I', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TLEIC1', title: 'Introduction to Food Technology', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TLEIC2', title: 'Principles of Food Preparation with Nutrition & Dietetics', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TLEIC3', title: 'Entrepreneurship', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TLEIC4', title: 'Home Economic Literacy', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PATH-FIT3', title: 'Physical Activities Towards Health and Fitness 3 (Basic Swimming and Mountaineering)', lec: 2, lab: 0, total: 2, prereq: '' }
            ],
            totalUnits: { lec: 29, lab: 0, total: 29 }
          },
          {
            semester: '2nd Semester',
            subjects: [
              { code: 'EDUC8', title: 'The Teacher and the Community, School Culture and Organizational Leadership with focus on the Philippine TVET System', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC9', title: 'Technology for Teaching and Learning 2', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC10', title: 'Curriculum Development and Evaluation with Emphasis on Trainers Methodology II', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC11', title: 'Foundation of Special and Inclusive Education', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC12', title: 'Assessment in Learning 2 with focus on Trainers Methodology I and II', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'EDUC13', title: 'Teaching ICT as an Exploratory Course', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'FSM1', title: 'Food Science I', lec: 2, lab: 1, total: 3, prereq: '' },
              { code: 'FSM2', title: 'Occupational Safety and Health Practices', lec: 1, lab: 2, total: 3, prereq: '' },
              { code: 'PATH-FIT4', title: 'Physical Activities Towards Health and Fitness 4 (Sports)', lec: 2, lab: 0, total: 2, prereq: '' }
            ],
            totalUnits: { lec: 23, lab: 3, total: 26 }
          }
        ]
      },
      {
        year: 'Third Year',
        semesters: [
          {
            semester: '1st Semester',
            subjects: [
              { code: 'RES1', title: 'Technology Research 1 (Methods of Research)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TLEIC5', title: 'Teaching Common Competencies in IA', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TLEIC6', title: 'Teaching Common Competencies in ICT', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'FSM3', title: 'Food Selection, Preparation and Preservation', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'FSM4', title: 'Basic Baking', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'FSM5', title: 'Meal Management I', lec: 1, lab: 2, total: 3, prereq: '' },
              { code: 'FSM6', title: 'Advanced Baking', lec: 1, lab: 2, total: 3, prereq: '' },
              { code: 'FSM7', title: 'Food Processing, Packing and Labelling', lec: 1, lab: 2, total: 3, prereq: '' },
              { code: 'FSM8', title: 'International Cuisine', lec: 1, lab: 2, total: 3, prereq: '' }
            ],
            totalUnits: { lec: 19, lab: 8, total: 27 }
          },
          {
            semester: '2nd Semester',
            subjects: [
              { code: 'RES2', title: 'Technology Research 2 (Undergraduate Thesis/Research Paper/Research Project)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TLEIC7', title: 'Teaching Common Competencies in AFA', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'TLEIC8', title: 'Teaching Common Competencies in HE', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'FSM9', title: 'Quantity Cookery', lec: 1, lab: 2, total: 3, prereq: '' },
              { code: 'FSM10', title: 'Food and Beverage Services', lec: 1, lab: 2, total: 3, prereq: '' },
              { code: 'FSM11', title: 'Cafeteria and Catering Management', lec: 1, lab: 2, total: 3, prereq: '' },
              { code: 'FSM12', title: 'Bartending and Bar Management', lec: 1, lab: 2, total: 3, prereq: '' },
              { code: 'EDUC14', title: 'Work-based Learning with Emphasis on Trainers Methodology', lec: 3, lab: 0, total: 3, prereq: '' }
            ],
            totalUnits: { lec: 16, lab: 8, total: 24 }
          }
        ]
      },
      {
        year: 'Fourth Year',
        semesters: [
          {
            semester: '1st Semester',
            subjects: [
              { code: 'FS1', title: 'Field Study 1', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'FS2', title: 'Field Study 2', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'AS1', title: 'Supervised Industrial Training', lec: 3, lab: 0, total: 3, prereq: '' }
            ],
            totalUnits: { lec: 9, lab: 0, total: 9 }
          },
          {
            semester: '2nd Semester',
            subjects: [
              { code: 'TI', title: 'Teaching Internship/Practice Teaching', lec: 6, lab: 0, total: 6, prereq: '' }
            ],
            totalUnits: { lec: 6, lab: 0, total: 6 }
          }
        ]
      }
    ],
    summary: {
      groups: [
        { name: 'General Education', units: '36 units' },
        { name: 'Professional Education', units: '54 units' },
        { name: 'Major/Specialization', units: '69 units' },
        { name: 'Mandated (PE & NSTP)', units: '14 units' },
        { name: 'Institutional', units: '4 units' }
      ],
      totalUnits: '177',
      electives: [
        'Teaching Common Competencies in IA',
        'Teaching Common Competencies in ICT',
        'Teaching Common Competencies in AFA',
        'Teaching Common Competencies in HE',
        'Food Science I',
        'Occupational Safety and Health Practices',
        'Food Selection, Preparation and Preservation',
        'Basic Baking'
      ]
    }
  };

  const summaryData = {
    title: 'SUMMARY OF UNITS',
    table: [
      { courses: 'General Education', legalBasis: 'CMO No. 20, s. 2013', cmoUnits: 36, subtotal: 36, actual: 36 },
      { courses: 'Professional Education', legalBasis: 'CMO No. 79, s. 2017', cmoUnits: 12, subtotal: 12, actual: 54 },
      { courses: 'Major/Specialization', legalBasis: 'CMO No. 79, s. 2017', cmoUnits: 69, subtotal: 69, actual: 69 },
      { courses: 'Mandated (PE & NSTP)', legalBasis: 'CMO No. 79, s. 2017', cmoUnits: 14, subtotal: 14, actual: 14 },
      { courses: 'Institutional', legalBasis: '', cmoUnits: 4, subtotal: 4, actual: 4 }
    ],
    totalUnits: 177
  };

  const admissionRequirements = {
    title: 'Admission Requirements for BTVTED Major in Food Service Management',
    requirements: [
      'Graduating senior high school student or equivalent',
      'Pass the college entrance exam (varies by school)',
      'Submit required documents (e.g., Form 137, NSO birth certificate, 2x2 photos)',
      'Interest in food service management and teaching'
    ],
    documents: [
      'Form 137 (High School Permanent Record)',
      'NSO/PSA Birth Certificate',
      'High School Diploma (if graduated)',
      'Certificate of Good Moral Character',
      '2x2 ID Photos (recent)',
      'Medical Certificate',
      'Barangay Clearance (if required)',
      'Interview/Assessment Result (if required)'
    ],
    process: [
      'Submit complete requirements to Admissions Office',
      'Take the entrance examination',
      'Attend interview/assessment (if required)',
      'Wait for admission results',
      'Complete enrollment process',
      'Attend orientation program'
    ],
    specialNotes: [
      'Demonstrated interest in culinary arts or food service',
      'Basic knowledge in home economics or related subjects',
      'Willingness to undergo hands-on training',
      'Passion for teaching and mentoring'
    ]
  };

  const careerOpportunities = {
    title: 'Career Opportunities for BTVTED Food Service Management Graduates',
    description: 'BTVTED graduates majoring in Food Service Management are equipped with both technical culinary skills and pedagogical expertise, making them highly qualified for various roles in education, hospitality, and entrepreneurship.',
    careers: [
      {
        position: 'Food Service Manager',
        description: 'Oversees daily operations of food service establishments ensuring quality, efficiency, and customer satisfaction',
        examples: 'Restaurants, Hotels, Catering companies, Hospitals',
        industries: 'Hospitality, Healthcare, Education institutions, Corporate dining'
      },
      {
        position: 'Culinary Instructor/Teacher',
        description: 'Teaches culinary arts and food service management in technical-vocational schools and colleges',
        examples: 'Technical schools, Culinary institutes, Senior high schools',
        industries: 'Education, Training institutions, Government training centers'
      },
      {
        position: 'Food and Beverage Supervisor',
        description: 'Manages food and beverage operations in hospitality establishments',
        examples: 'Hotels, Resorts, Cruise ships, Convention centers',
        industries: 'Tourism, Hospitality, Event management, Entertainment'
      },
      {
        position: 'Kitchen Manager',
        description: 'Responsible for kitchen operations including staff supervision, inventory, and quality control',
        examples: 'Restaurants, Hotels, Catering services, Institutional kitchens',
        industries: 'Food service, Hospitality, Healthcare facilities, Schools'
      },
      {
        position: 'Catering Manager',
        description: 'Plans and executes catering services for events, weddings, and corporate functions',
        examples: 'Catering companies, Event planners, Hotels with catering services',
        industries: 'Event planning, Hospitality, Corporate services, Wedding industry'
      },
      {
        position: 'Food Safety Officer',
        description: 'Ensures compliance with food safety regulations and standards in food establishments',
        examples: 'Government agencies, Food manufacturing companies, Restaurant chains',
        industries: 'Public health, Food manufacturing, Quality assurance, Regulatory'
      }
    ],
    additionalRoles: [
      'Restaurant Entrepreneur',
      'Menu Developer',
      'Food Production Supervisor',
      'Nutrition Program Coordinator',
      'Food Service Consultant',
      'Banquet Manager',
      'Pastry Chef Instructor',
      'Food Stylist Educator',
      'Hospitality Trainer',
      'Culinary School Administrator'
    ],
    teachingPositions: [
      'TVET Instructor in Food Service',
      'Technical-Vocational Teacher',
      'Culinary Arts Professor',
      'Hospitality Trainer',
      'Food Technology Educator'
    ],
    industryPositions: [
      'Kitchen Manager',
      'Menu Developer',
      'Food Production Supervisor',
      'Quality Assurance Specialist',
      'Nutrition Program Coordinator'
    ]
  };

  return (
    <div className="bsis-program">
      {/* Hero Section */}
      <div className="program-hero">
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              <h1 className="program-title">{programData.name}</h1>
              <p className="program-code">Major in {programData.major}</p>
              <p className="program-tagline">Developing Competent Technical-Vocational Educators</p>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">4 years</span>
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
                <h2>BACHELOR OF TECHNICAL-VOCATIONAL TEACHER EDUCATION (BTVTEd)</h2>
                <div className="effective-year">
                  Effective Academic Year: {curriculumData.effectiveYear}
                </div>
                <div className="major-name">
                  Major in FOOD AND SERVICE MANAGEMENT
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
                                      <td className="subject-prereq">{subject.prereq || '-'}</td>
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
                <div className="summary-table-container">
                  <table className="summary-table">
                    <thead>
                      <tr>
                        <th>COURSES</th>
                        <th>LEGAL BASES</th>
                        <th>CMO No. 79, s. 2017</th>
                        <th>SUBTOTAL</th>
                        <th>ACTUAL</th>
                      </tr>
                    </thead>
                    <tbody>
                      {summaryData.table.map((row, index) => (
                        <tr key={index}>
                          <td className="course-category"><strong>{row.courses}</strong></td>
                          <td>{row.legalBasis}</td>
                          <td>{row.cmoUnits}</td>
                          <td>{row.subtotal}</td>
                          <td><strong>{row.actual}</strong></td>
                        </tr>
                      ))}
                      <tr className="total-row">
                        <td colSpan="3"><strong>TOTAL UNITS</strong></td>
                        <td colSpan="2"><strong>{summaryData.totalUnits}</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Prepared by section */}
              <div className="signature-section">
                <div className="signature">
                  <div className="signature-title">Prepared by:</div>
                  <div className="signature-name">NIEVA T. BAPILAR, PhD</div>
                  <div className="signature-position">Program Head, College of Teacher Education</div>
                </div>
                
                <div className="signature">
                  <div className="signature-title">Approved by:</div>
                  <div className="signature-name">ARNEL B. QUIÑO, PhD</div>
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
              <h2>Food Service Management Facilities</h2>
              <p className="facilities-description">
                Our BTVTED Food Service Management program features industry-standard facilities designed 
                to provide students with practical, hands-on experience. From commercial kitchens to 
                restaurant simulations, our facilities mirror real-world food service environments.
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
                <h3>Key Features of Our Food Service Facilities</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-utensils"></i>
                    </div>
                    <h4>Commercial Equipment</h4>
                    <p>Professional-grade kitchen equipment including industrial ovens, ranges, and food processors</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-temperature-low"></i>
                    </div>
                    <h4>Temperature Control</h4>
                    <p>Walk-in refrigerators, freezers, and temperature monitoring systems for food safety</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-user-graduate"></i>
                    </div>
                    <h4>Teaching Stations</h4>
                    <p>Individual workstations with overhead cameras and monitors for instructional demonstrations</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-shield-alt"></i>
                    </div>
                    <h4>Safety Systems</h4>
                    <p>Commercial ventilation, fire suppression systems, and safety equipment throughout all labs</p>
                  </div>
                </div>
              </div>

              {/* Additional Facilities Info */}
              <div className="facilities-info">
                <h3>Laboratory Access and Guidelines</h3>
                <ul className="facility-list">
                  <li>
                    <i className="fas fa-clock"></i>
                    <span><strong>Laboratory Hours:</strong> Monday to Saturday, 7:00 AM - 8:00 PM</span>
                  </li>
                  <li>
                    <i className="fas fa-user-chef"></i>
                    <span><strong>Supervision:</strong> Certified culinary instructors present during all lab sessions</span>
                  </li>
                  <li>
                    <i className="fas fa-tshirt"></i>
                    <span><strong>Uniform Requirements:</strong> Complete chef's uniform required for all kitchen activities</span>
                  </li>
                  <li>
                    <i className="fas fa-clipboard-check"></i>
                    <span><strong>Safety Certification:</strong> Food safety handler certification required prior to lab use</span>
                  </li>
                  <li>
                    <i className="fas fa-box"></i>
                    <span><strong>Supplies Provided:</strong> Basic ingredients and materials provided for course-related projects</span>
                  </li>
                  <li>
                    <i className="fas fa-calendar-alt"></i>
                    <span><strong>Booking System:</strong> Advanced scheduling required for special projects and practice sessions</span>
                  </li>
                </ul>
              </div>

              {/* Specialized Equipment Section */}
              <div className="facilities-info" style={{ marginTop: '20px' }}>
                <h3>Specialized Equipment Available</h3>
                <div className="equipment-grid">
                  <div className="equipment-item">
                    <i className="fas fa-blender"></i>
                    <span>Commercial Blenders & Mixers</span>
                  </div>
                  <div className="equipment-item">
                    <i className="fas fa-fire"></i>
                    <span>Gas & Induction Ranges</span>
                  </div>
                  <div className="equipment-item">
                    <i className="fas fa-temperature-high"></i>
                    <span>Convection & Deck Ovens</span>
                  </div>
                  <div className="equipment-item">
                    <i className="fas fa-weight"></i>
                    <span>Digital Scales & Measures</span>
                  </div>
                  <div className="equipment-item">
                    <i className="fas fa-vial"></i>
                    <span>Food Analysis Equipment</span>
                  </div>
                  <div className="equipment-item">
                    <i className="fas fa-cocktail"></i>
                    <span>Beverage Station Equipment</span>
                  </div>
                </div>
              </div>
            </div>
          )}
{/* Faculty Tab */}
{activeTab === 'faculty' && (
  <div className="faculty-content">
    <h2>BTVTED Faculty</h2>
    <p className="faculty-description">Meet our distinguished faculty members who bring a wealth of industry experience and academic expertise to the Bachelor of Technical-Vocational Teacher Education program.</p>
    
    <div className="faculty-list">
      {/* Professor Nieva T. Bapilar */}
      <div className="faculty-card">
        <div className="faculty-header">
          <h3>Nieva T. Bapilar</h3>
          <p className="faculty-position">Professor & Program Coordinator</p>
        </div>
        <div className="faculty-body">
          <div className="faculty-details">
            <div className="detail">
              <strong>Education:</strong>
              <p>Ph.D. in Technical Education, Master of Arts in Teaching Technology, Bachelor in Industrial Education</p>
            </div>
            <div className="detail">
              <strong>Expertise:</strong>
              <div className="expertise-tags">
                <span className="expertise-tag">Curriculum Development</span>
                <span className="expertise-tag">Vocational Pedagogy</span>
                <span className="expertise-tag">Educational Technology</span>
                <span className="expertise-tag">Assessment Methods</span>
                <span className="expertise-tag">Industrial Training</span>
              </div>
            </div>
            <div className="detail">
              <strong>Experience:</strong>
              <p>20+ years of experience in technical-vocational education, 15 years as BTVTED program coordinator, multiple research publications in vocational education journals, certified technical trainer.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Professor Mia Rose C. Coto */}
      <div className="faculty-card">
        <div className="faculty-header">
          <h3>Mia Rose C. Coto</h3>
          <p className="faculty-position">Associate Professor & Industry Liaison</p>
        </div>
        <div className="faculty-body">
          <div className="faculty-details">
            <div className="detail">
              <strong>Education:</strong>
              <p>Master of Science in Industrial Education, Bachelor in Industrial Technology, TESDA National Certificate Holder</p>
            </div>
            <div className="detail">
              <strong>Expertise:</strong>
              <div className="expertise-tags">
                <span className="expertise-tag">Industry Partnerships</span>
                <span className="expertise-tag">Skills Training</span>
                <span className="expertise-tag">Workplace Learning</span>
                <span className="expertise-tag">Competency Assessment</span>
                <span className="expertise-tag">Technical Writing</span>
              </div>
            </div>
            <div className="detail">
              <strong>Experience:</strong>
              <p>18 years of teaching experience, established partnerships with 50+ industries for student internships, authored technical training modules, served as consultant for various technical schools.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Professor Rosalinda E. Bautista */}
      <div className="faculty-card">
        <div className="faculty-header">
          <h3>Rosalinda E. Bautista</h3>
          <p className="faculty-position">Assistant Professor & Research Specialist</p>
        </div>
        <div className="faculty-body">
          <div className="faculty-details">
            <div className="detail">
              <strong>Education:</strong>
              <p>Ph.D. in Educational Research, Master of Arts in Education, Bachelor of Technical Teacher Education</p>
            </div>
            <div className="detail">
              <strong>Expertise:</strong>
              <div className="expertise-tags">
                <span className="expertise-tag">Educational Research</span>
                <span className="expertise-tag">Statistical Analysis</span>
                <span className="expertise-tag">Program Evaluation</span>
                <span className="expertise-tag">Learning Assessment</span>
                <span className="expertise-tag">Academic Writing</span>
              </div>
            </div>
            <div className="detail">
              <strong>Experience:</strong>
              <p>15 years in technical education research, published 25+ research papers, conducted workshops on research methodology, recipient of national research awards in vocational education.</p>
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
              <h2>{admissionRequirements.title}</h2>
              
              <div className="admission-section">
                <h3>Basic Requirements</h3>
                <ul className="requirements-list">
                  {admissionRequirements.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className="admission-section">
                <h3>Required Documents</h3>
                <ul className="documents-list">
                  {admissionRequirements.documents.map((doc, index) => (
                    <li key={index}>{doc}</li>
                  ))}
                </ul>
              </div>

              <div className="admission-section">
                <h3>Admission Process</h3>
                <ol className="process-list">
                  {admissionRequirements.process.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="admission-section">
                <h3>Special Considerations</h3>
                <ul className="special-notes">
                  {admissionRequirements.specialNotes.map((note, index) => (
                    <li key={index}>{note}</li>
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

export default BTVTEDProgram;