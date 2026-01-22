import React, { useState, useEffect } from 'react';
import './Is.css';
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

const BSISProgram = () => {
  const [activeTab, setActiveTab] = useState('description');
  const [expandedYear, setExpandedYear] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const programData = {
    name: 'Bachelor of Science in Information Systems (BSIS)',
    code: 'BSIS',
    duration: '4 years',
    totalUnits: '156 units',
    description: 'A comprehensive program that combines business management principles with information technology to develop professionals capable of designing, implementing, and managing information systems in various organizational settings. This program equips students with both technical expertise and business acumen to bridge the gap between technology and organizational needs.',
  };

  // ============ STEP 2: ADD YOUR NEW PICTURES TO THIS ARRAY ============
  const facilitiesSlides = [
    // Existing slides
    {
      id: 1,
      image: is,
    },
    {
      id: 2,
      image: is2,
    },
    {
      id: 3,
      image: is3,
    },
    {
      id: 4,
      image: is4,
    },
   /* {
      id: 5,
      image: is2,
    },
    
    // ============ ADD NEW SLIDES BELOW THIS LINE ============
    /*
    // Example 1: Programming Lab
    {
      id: 6, // Always use the next number
      image: is5, // Use the imported variable
      title: 'Programming Laboratory',
      description: 'Specialized lab for software development and coding exercises with modern IDEs and debugging tools.'
    },
    
    // Example 2: Database Lab
    {
      id: 7,
      image: is6,
      title: 'Database Laboratory',
      description: 'Lab dedicated to database management systems, SQL queries, and data analytics projects.'
    },
    
    // Example 3: Multimedia Studio
    {
      id: 8,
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
    e.target.src = `https://via.placeholder.com/800x400/1a2a6c/ffffff?text=${encodeURIComponent(title || 'Facility Image')}`;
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
    setExpandedYear(expandedYear === yearIndex ? null : yearIndex);
  };

  const curriculumData = {
    effectiveYear: '2025-2026',
    years: [
      {
        year: 'FIRST YEAR',
        semesters: [
          {
            semester: 'FIRST SEMESTER',
            subjects: [
              { code: 'CCIS101', title: 'Introduction to Computing', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'CCIS102', title: 'Computer Programming 1', lec: 2, lab: 1, total: 3, prereq: '' },
              { code: 'PCIS101', title: 'Fundamentals of Information Systems', lec: 2, lab: 1, total: 3, prereq: '' },
              { code: 'GE 101', title: 'Purposive Communication', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE 102', title: 'Readings in Philippine History', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE 103', title: 'Mathematics in the Modern World', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PATHFIT1', title: 'Movement Competency Training', lec: 2, lab: 0, total: 2, prereq: '' },
              { code: 'PES1', title: 'Review of DTC Student Handbook', lec: 2, lab: 0, total: 2, prereq: '' },
              { code: 'NSTP1', title: 'National Service Training Program 1', lec: 3, lab: 0, total: 3, prereq: '' }
            ],
            totalUnits: { lec: 23, lab: 2, total: 25 }
          },
          {
            semester: 'SECOND SEMESTER',
            subjects: [
              { code: 'PCIS102', title: 'Professional Issues in Information Systems', lec: 3, lab: 0, total: 3, prereq: 'PCIS101' },
              { code: 'CCIS103', title: 'Computer Programming 2', lec: 2, lab: 1, total: 3, prereq: 'CCIS101 & CCIS102' },
              { code: 'MAT101', title: 'Advanced Algebra with Trigonometry', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE 104', title: 'Understanding the Self with Mental Health', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE 105', title: 'Science, Technology and Society', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PATH-FIT 2', title: 'Physical Activities Towards Health and Fitness 2 (Dance)', lec: 2, lab: 0, total: 2, prereq: 'PATHFIT1' },
              { code: 'NSTP2', title: 'National Service Training Program 2', lec: 3, lab: 0, total: 3, prereq: 'NSTP1' }
            ],
            totalUnits: { lec: 19, lab: 1, total: 20 }
          }
        ]
      },
      {
        year: 'SECOND YEAR',
        semesters: [
          {
            semester: 'FIRST SEMESTER',
            subjects: [
              { code: 'CCIS104', title: 'Data Structure and Algorithms', lec: 2, lab: 1, total: 3, prereq: 'CCIS103' },
              { code: 'DM101', title: 'Organization and Management Concepts', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE 106', title: 'Ethics with Peace Education Studies', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE 107', title: 'The Contemporary World with Indigenous People Studies', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE108', title: 'Art Appreciation', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'MAT102', title: 'Advances Statistics', lec: 3, lab: 0, total: 3, prereq: 'MAT101' },
              { code: 'PCIS103', title: 'IT Infrastructure and Network Technologies', lec: 2, lab: 1, total: 3, prereq: 'PCIS102' },
              { code: 'PATH-FIT 3', title: 'Physical Activities Towards Health and Fitness 3 (Basic Swimming and Mountaineering)', lec: 2, lab: 0, total: 2, prereq: 'PATHFIT2' }
            ],
            totalUnits: { lec: 21, lab: 2, total: 23 }
          },
          {
            semester: 'SECOND SEMESTER',
            subjects: [
              { code: 'GE109', title: 'Life and Works of Rizal', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE110', title: 'Mathematics, Science and Technology (Living in IT Era)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE111', title: 'Social Sciences and Philosophy (Gender and Society)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'DM102', title: 'Financial Management', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'CCIS105', title: 'Information Management', lec: 3, lab: 0, total: 3, prereq: 'DM101' },
              { code: 'PCIS104', title: 'Systems Analysis and Design', lec: 2, lab: 1, total: 3, prereq: 'PCIS103' },
              { code: 'PATH-FIT 4', title: 'Physical Activities Towards Health and Fitness 4 (Sports)', lec: 2, lab: 0, total: 2, prereq: 'PATHFIT3' }
            ],
            totalUnits: { lec: 19, lab: 1, total: 20 }
          }
        ]
      },
      {
        year: 'THIRD YEAR',
        semesters: [
          {
            semester: 'FIRST SEMESTER',
            subjects: [
              { code: 'GE112', title: 'Arts and Humanities (Philippine Popular Culture)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE113', title: 'Advanced Physics', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE114', title: 'Mathematics, Science and Technology (Environmental Science)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PEIS101', title: 'Human Computer Interaction', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'DM103', title: 'Business Process Management', lec: 3, lab: 0, total: 3, prereq: 'DM102' },
              { code: 'CCIS106', title: 'Application Development and Emerging Technologies', lec: 2, lab: 1, total: 3, prereq: 'CCIS105' },
              { code: 'PCIS105', title: 'Enterprise Architecture', lec: 3, lab: 0, total: 3, prereq: 'PCIS104' }
            ],
            totalUnits: { lec: 20, lab: 1, total: 21 }
          },
          {
            semester: 'SECOND SEMESTER',
            subjects: [
              { code: 'GE115', title: 'Masining na Pagpapahayag', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE116', title: 'Panitikan ng Pilipinas', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'GE117', title: 'Social Sciences and Philosophy (The Entrepreneurial Mind)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'QUAMETIS', title: 'Quantitative Methods', lec: 2, lab: 1, total: 3, prereq: '' },
              { code: 'PEIS102', title: 'Customer Relationship Management', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PCIS106', title: 'IS Project Management 1', lec: 2, lab: 1, total: 3, prereq: 'PCIS105' },
              { code: 'DM104', title: 'Evaluation of Business Performance', lec: 3, lab: 0, total: 3, prereq: 'DM103' }
            ],
            totalUnits: { lec: 19, lab: 2, total: 21 }
          }
        ]
      },
      {
        year: 'FOURTH YEAR',
        semesters: [
          {
            semester: 'FIRST SEMESTER',
            subjects: [
              { code: 'PEIS103', title: 'IT Service Management', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'CAP101', title: 'Capstone Project 1', lec: 2, lab: 1, total: 3, prereq: '' },
              { code: 'PRAC101', title: 'Practicum for Information Systems', lec: 6, lab: 0, total: 6, prereq: '4th Year Standing' }
            ],
            totalUnits: { lec: 11, lab: 1, total: 12 }
          },
          {
            semester: 'SECOND SEMESTER',
            subjects: [
              { code: 'GE118', title: 'Arts & Humanities (The Entrepreneurial Mind)', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PEIS104', title: 'IS Innovations and New Technologies', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PEIS105', title: 'IT Security and Management', lec: 3, lab: 0, total: 3, prereq: '' },
              { code: 'PCIS107', title: 'IS Strategy, Management and Acquisition', lec: 3, lab: 0, total: 3, prereq: 'PCIS106' },
              { code: 'CAP102', title: 'Capstone Project 2', lec: 2, lab: 1, total: 3, prereq: '' }
            ],
            totalUnits: { lec: 14, lab: 1, total: 15 }
          }
        ]
      }
    ],
    summary: {
      groups: [
        { name: 'I. General Education', units: 54 },
        { name: 'II. Common Courses', units: 18 },
        { name: 'III. Professional Courses', units: 48 },
        { name: 'IV. Professional Electives', units: 15 },
        { name: 'V. Additional Math Requirements', units: 6 },
        { name: 'VI. PE', units: 8 },
        { name: 'VII. NSTP', units: 6 },
        { name: 'VIII. Institutional', units: 2 }
      ],
      totalUnits: 156,
      electives: [
        'IS Elect 1 Human Computer Interaction',
        'IS Elect 2 IT Service Management',
        'IS Elect 3 Customer Relationship Management',
        'IS Elect 4 IS Innovations and New Technologies',
        'IS Elect 5 IT Security and Management'
      ]
    }
  };

  const admissionRequirements = {
    title: 'Admission Requirements for BS Information System',
    requirements: [
      'Graduating senior high school student or equivalent',
      'Pass the college entrance exam (varies by school)',
      'Submit required documents (e.g., Form 137, NSO birth certificate, 2x2 photos)'
    ],
    documents: [
      'Form 137 (High School Permanent Record)',
      'NSO/PSA Birth Certificate',
      'High School Diploma (if graduated)',
      'Certificate of Good Moral Character',
      '2x2 ID Photos (recent)',
      'Medical Certificate',
      'Barangay Clearance (if required)'
    ],
    process: [
      'Submit complete requirements to Admissions Office',
      'Take the entrance examination',
      'Attend interview (if required)',
      'Wait for admission results',
      'Complete enrollment process'
    ]
  };

  const careerOpportunities = {
    title: 'Career Opportunities for BSIS Graduates',
    careers: [
      {
        position: 'IT Project Manager',
        description: 'Plan, execute, and close IT projects while managing resources, timelines, and budgets',
        examples: 'Accenture, IBM, Deloitte',
        industries: 'Consulting firms, IT companies, Large corporations'
      },
      {
        position: 'Systems Analyst',
        description: 'Analyze business requirements and design effective information system solutions',
        examples: 'Banks, Government agencies, Insurance companies',
        industries: 'Financial institutions, Public sector, Healthcare'
      },
      {
        position: 'Software Developer',
        description: 'Design, code, test, and maintain software applications and systems',
        examples: 'Startups, Tech companies, Software development firms',
        industries: 'Technology, E-commerce, Mobile applications'
      },
      {
        position: 'Data Analyst',
        description: 'Collect, process, and analyze data to provide insights for decision-making',
        examples: 'Marketing firms, Research companies, Financial institutions',
        industries: 'Market research, Business intelligence, Analytics'
      },
      {
        position: 'Cybersecurity Specialist',
        description: 'Protect information systems from cyber threats and ensure data security',
        examples: 'Government agencies, Financial institutions, Security firms',
        industries: 'Finance, Defense, Critical infrastructure'
      }
    ],
    additionalRoles: [
      'Database Administrator',
      'Network Administrator',
      'IT Consultant',
      'Business Analyst',
      'Quality Assurance Specialist',
      'ERP Specialist',
      'IT Auditor'
    ]
  };

  const facultyData = {
    title: 'BSIS Program Faculty',
    description: 'Our BSIS program is taught by experienced faculty members with industry expertise and academic excellence. Our professors combine theoretical knowledge with practical experience to prepare students for successful careers in information systems.',
    faculty: [
      {
        name: 'Dr. Maria Santos, PhD',
        position: 'Professor, Information Systems',
        education: 'PhD in Information Systems, University of the Philippines',
        expertise: ['Enterprise Systems', 'Business Intelligence', 'IT Strategy'],
        experience: '15+ years in academia and IT consulting'
      },
      {
        name: 'Prof. Juan Dela Cruz, MIT',
        position: 'Associate Professor, Software Engineering',
        education: 'Master in Information Technology, Ateneo de Manila University',
        expertise: ['Software Development', 'Database Systems', 'Web Technologies'],
        experience: '12+ years in software industry and teaching'
      },
      {
        name: 'Prof. Anna Reyes, MSCS',
        position: 'Assistant Professor, Data Analytics',
        education: 'MS in Computer Science, De La Salle University',
        expertise: ['Data Mining', 'Business Analytics', 'Machine Learning'],
        experience: '10+ years in data analysis and research'
      },
      {
        name: 'Prof. Michael Tan, MBA',
        position: 'Lecturer, Business Information Systems',
        education: 'MBA, University of Santo Tomas',
        expertise: ['IT Management', 'Project Management', 'Business Process'],
        experience: '8+ years in IT project management'
      },
      {
        name: 'Prof. Sophia Chen, MEng',
        position: 'Instructor, Network Technologies',
        education: 'Master in Engineering, Mapua University',
        expertise: ['Network Security', 'Cloud Computing', 'Infrastructure'],
        experience: '7+ years in network administration'
      },
      {
        name: 'Prof. Robert Lim, MIT',
        position: 'Instructor, System Analysis',
        education: 'Master in Information Technology, Polytechnic University',
        expertise: ['Systems Analysis', 'UI/UX Design', 'Requirements Engineering'],
        experience: '6+ years in system design and development'
      }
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
              <p className="program-tagline">Bridging Technology and Business Solutions</p>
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
                <h2>BSIS Curriculum</h2>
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
                    <h4>IS Elective Courses</h4>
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

          {/* Facilities Tab with Slideshow */}
          {activeTab === 'facilities' && (
            <div className="facilities-content">
              <h2>BSIS Program Facilities</h2>
              <p className="facilities-description">
                Our BSIS program provides state-of-the-art facilities designed to enhance learning and practical experience. 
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
                <h3>Key Features of Our Facilities</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-desktop"></i>
                    </div>
                    <h4>Modern Equipment</h4>
                    <p>Latest computers, servers, and networking devices for hands-on learning</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-wifi"></i>
                    </div>
                    <h4>High-Speed Connectivity</h4>
                    <p>Gigabit internet and campus-wide WiFi for research and development</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-users"></i>
                    </div>
                    <h4>Collaborative Spaces</h4>
                    <p>Team rooms and presentation areas for group projects</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-shield-alt"></i>
                    </div>
                    <h4>Security Systems</h4>
                    <p>Secure access control and surveillance for equipment protection</p>
                  </div>
                </div>
              </div>

              {/* Additional Facilities Info */}
              <div className="facilities-info">
                <h3>Laboratory Access and Usage</h3>
                <ul className="facility-list">
                  <li>
                    <i className="fas fa-clock"></i>
                    <span><strong>Operating Hours:</strong> Monday to Friday, 8:00 AM - 9:00 PM</span>
                  </li>
                  <li>
                    <i className="fas fa-calendar-check"></i>
                    <span><strong>Reservation System:</strong> Online booking available for project work</span>
                  </li>
                  <li>
                    <i className="fas fa-user-graduate"></i>
                    <span><strong>Student Support:</strong> Lab assistants available during operating hours</span>
                  </li>
                  <li>
                    <i className="fas fa-tools"></i>
                    <span><strong>Technical Support:</strong> On-site IT support for hardware/software issues</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

{/* Faculty Tab */}
{activeTab === 'faculty' && (
  <div className="faculty-content">
    <h2>BSIS Faculty</h2>
    <p className="faculty-description">Meet our distinguished faculty members who are experts in the field of Information Systems, bringing both academic excellence and industry experience to the classroom.</p>
    
    <div className="faculty-list">
      {/* Professor 1 */}
      <div className="faculty-card">
        <div className="faculty-header">
          <h3>Julius Jess T Estose</h3>
          <p className="faculty-position">Professor / Program Coordinator</p>
        </div>
        <div className="faculty-body">
          <div className="faculty-details">
            <div className="detail">
              <strong>Education:</strong>
              <p>PhD in Information Technology, Master of Science in Information Systems, Bachelor of Science in Computer Science</p>
            </div>
            <div className="detail">
              <strong>Expertise:</strong>
              <div className="expertise-tags">
                <span className="expertise-tag">Database Systems</span>
                <span className="expertise-tag">Systems Analysis</span>
                <span className="expertise-tag">IT Project Management</span>
                <span className="expertise-tag">Enterprise Architecture</span>
              </div>
            </div>
            <div className="detail">
              <strong>Experience:</strong>
              <p>15+ years in academia with extensive industry experience in IT consulting and system implementation. Published multiple research papers in international journals.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Professor 2 */}
      <div className="faculty-card">
        <div className="faculty-header">
          <h3>Felipe S. Banol Jr</h3>
          <p className="faculty-position">Associate Professor</p>
        </div>
        <div className="faculty-body">
          <div className="faculty-details">
            <div className="detail">
              <strong>Education:</strong>
              <p>Master of Science in Information Systems, Bachelor of Science in Information Technology, Certified Information Systems Security Professional (CISSP)</p>
            </div>
            <div className="detail">
              <strong>Expertise:</strong>
              <div className="expertise-tags">
                <span className="expertise-tag">Cybersecurity</span>
                <span className="expertise-tag">Network Security</span>
                <span className="expertise-tag">Ethical Hacking</span>
                <span className="expertise-tag">Information Security Management</span>
              </div>
            </div>
            <div className="detail">
              <strong>Experience:</strong>
              <p>12 years teaching experience with 8 years in IT security industry. Former security consultant for banking and government institutions.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Professor 3 */}
      <div className="faculty-card">
        <div className="faculty-header">
          <h3>Angelica V. Pacris</h3>
          <p className="faculty-position">Assistant Professor</p>
        </div>
        <div className="faculty-body">
          <div className="faculty-details">
            <div className="detail">
              <strong>Education:</strong>
              <p>Master in Information Systems, Bachelor of Science in Information Systems, AWS Certified Solutions Architect</p>
            </div>
            <div className="detail">
              <strong>Expertise:</strong>
              <div className="expertise-tags">
                <span className="expertise-tag">Cloud Computing</span>
                <span className="expertise-tag">Web Development</span>
                <span className="expertise-tag">Business Intelligence</span>
                <span className="expertise-tag">Data Analytics</span>
              </div>
            </div>
            <div className="detail">
              <strong>Experience:</strong>
              <p>8 years in software development and cloud solutions. Active researcher in business intelligence applications for small and medium enterprises.</p>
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

export default BSISProgram;