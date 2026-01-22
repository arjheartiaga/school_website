import React, { useState, useEffect } from 'react';
import './Crim.css';
import Buttom from "../Buttom/Buttom";

// ============ STEP 1: IMPORT YOUR IMAGES HERE ============
// Existing images
import cr1 from '../../utils/images/c1.jpg';
import cr2 from '../../utils/images/c2.jpg';
import cr3 from '../../utils/images/c3.jpg';
import cr4 from '../../utils/images/c4.jpg';

// ============ ADD NEW IMAGES BELOW ============
// Example: Uncomment and add your new images
// import cr5 from '../../utils/images/cr5.jpg';
// import cr6 from '../../utils/images/cr6.jpg';
// import cr7 from '../../utils/images/cr7.jpg';

const Crim = () => {
  const [activeTab, setActiveTab] = useState('description');
  const [expandedYear, setExpandedYear] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const programData = {
    name: 'Bachelor of Science in Criminology (BSCRIM)',
    code: 'BSCRIM',
    duration: '4 years',
    totalUnits: '187 units',
    description: 'A professional program that deals with the scientific study of crimes, criminals, and victims, as well as the prevention and control of crime. This program prepares students for careers in law enforcement, criminal investigation, correctional administration, and other related fields in the criminal justice system.',
  };

  // ============ STEP 2: ADD YOUR NEW PICTURES TO THIS ARRAY ============
  const facilitiesSlides = [
    // Existing slides
    {
      id: 1,
      image: cr1,
      title: 'Crime Laboratory',
      description: 'Modern forensic laboratory equipped with chemical analysis equipment, microscopy tools, and evidence examination stations.'
    },
    {
      id: 2,
      image: cr2,
      title: 'Firearms Range',
      description: 'Indoor shooting range with safety protocols, target systems, and various firearm types for marksmanship training.'
    },
    {
      id: 3,
      image: cr3,
      title: 'Mock Crime Scene Room',
      description: 'Simulated crime scene environment for practical investigation exercises and evidence collection training.'
    },
    {
      id: 4,
      image: cr4,
      title: 'Criminalistics Classroom',
      description: 'Specialized classroom with display cases for evidence samples, forensic equipment, and investigation tools.'
    },
    /*
    // ============ ADD NEW SLIDES BELOW THIS LINE ============
    // Example 1: Forensic Photography Lab
    {
      id: 5,
      image: cr5,
      title: 'Forensic Photography Lab',
      description: 'Digital photography station with evidence documentation equipment and photo enhancement software.'
    },
    
    // Example 2: Courtroom Simulation
    {
      id: 6,
      image: cr6,
      title: 'Courtroom Simulation',
      description: 'Mock courtroom for practicing testimony, evidence presentation, and legal procedures.'
    },
    
    // Example 3: Criminal Justice Library
    {
      id: 7,
      image: cr7,
      title: 'Criminal Justice Library',
      description: 'Specialized library with legal references, criminology journals, and case study materials.'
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
    e.target.src = `https://via.placeholder.com/800x400/8b0000/ffffff?text=${encodeURIComponent(title || 'Facility Image')}`;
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
    effectiveYear: "2024 – 2025",
    years: [
      {
        year: "FIRST YEAR",
        semesters: [
          {
            semester: "FIRST YEAR - 1st Semester",
            subjects: [
              { code: "GE101", title: "Purposive Communication", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "GE102", title: "Reading in Philippine History", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "GE103", title: "Mathematics in the Modern World", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "GE104", title: "Understanding the Self", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "EC1", title: "Basic Computer", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CRIM1", title: "Introduction to Criminology", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "PATHFIT1", title: "Path Fit 1-Fundamental of Martial Arts", lec: "2", lab: "0", units: "2", prereq: "" },
              { code: "NSTP1", title: "NROTC", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "PES1", title: "Review of DTC Student Handbook", lec: "2", lab: "0", units: "2", prereq: "" }
            ],
            totalUnits: { lec: "25", lab: "0", total: "25" }
          },
          {
            semester: "FIRST YEAR - 2nd Semester",
            subjects: [
              { code: "GE105", title: "Science, Technology & Society", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "GE106", title: "Ethics", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "GE107", title: "The Contemporary World", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "GE108", title: "Art Appreciation", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "EC2", title: "Drugs Education", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CLJ1", title: "Intro to Philippine Criminal Justice System", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "PATHFIT2", title: "Path Fit 2-Amis and Disarming Techniques", lec: "2", lab: "0", units: "2", prereq: "" },
              { code: "PES2", title: "Values Education", lec: "2", lab: "0", units: "2", prereq: "" },
              { code: "NSTP2", title: "NROTC", lec: "3", lab: "0", units: "3", prereq: "" }
            ],
            totalUnits: { lec: "25", lab: "0", total: "25" }
          }
        ]
      },
      {
        year: "SECOND YEAR",
        semesters: [
          {
            semester: "SECOND YEAR - 1st Semester",
            subjects: [
              { code: "GE109", title: "Arts and Humanities", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "PC", title: "Life and Work of Rizal", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CDI1", title: "Fundamentals of Investigation and Intelligence", lec: "4", lab: "0", units: "4", prereq: "" },
              { code: "LEA1", title: "Law Enforcement Organization and Administration", lec: "4", lab: "0", units: "4", prereq: "" },
              { code: "LEA2", title: "Comparative Model in Policing", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CRIM2", title: "Theories of Crime Causation", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "EC3", title: "Speech Communication", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "EC4", title: "Gender and Society", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "PATHFIT3", title: "Path Fit 3-First Aid and Water Safety", lec: "2", lab: "0", units: "2", prereq: "" }
            ],
            totalUnits: { lec: "28", lab: "0", total: "28" }
          },
          {
            semester: "SECOND YEAR - 2nd Semester",
            subjects: [
              { code: "CA1", title: "Institutional Correction", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "Forensic1", title: "Forensic Photography", lec: "2", lab: "1", units: "3", prereq: "" },
              { code: "CFLM1", title: "Character Formation, Nationalism and Patriotism", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CDI2", title: "Specialized Crime Investigation 1 with Legal Medicine", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "Forensic2", title: "Personal Identification Techniques", lec: "2", lab: "1", units: "3", prereq: "" },
              { code: "AGE", title: "General Chemistry (Organic)", lec: "2", lab: "1", units: "3", prereq: "" },
              { code: "CRIM3", title: "Human Behavior and Victimology", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "LEA3", title: "Introduction to Industrial Security Concepts", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "PATHFIT4", title: "Path Fit 4-Fundamentals of Marksmanship", lec: "2", lab: "0", units: "2", prereq: "" }
            ],
            totalUnits: { lec: "23", lab: "3", total: "26" }
          }
        ]
      },
      {
        year: "THIRD YEAR",
        semesters: [
          {
            semester: "THIRD YEAR - 1st Semester",
            subjects: [
              { code: "CLL2", title: "Human Rights Education", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CFLM2", title: "Character Formation with Leadership, Decision Making, Management and Administration", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CDI3", title: "Specialized Crime Investigation 2", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "Forensic3", title: "Forensic Chemistry and Toxicology", lec: "3", lab: "2", units: "5", prereq: "" },
              { code: "CLL3", title: "Criminal Law (Book 1)", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "LEA4", title: "Law Enforcement Operations and Planning with Crime Mapping", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CDM", title: "Traffic Management and Accident Investigation with Driving", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CRIM4", title: "Professional Conduct and Ethical Standards", lec: "3", lab: "0", units: "3", prereq: "" }
            ],
            totalUnits: { lec: "24", lab: "2", total: "26" }
          },
          {
            semester: "THIRD YEAR - 2nd Semester",
            subjects: [
              { code: "CA2", title: "Non-Institutional Corrections", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CLJ4", title: "Criminal Law (Book 2)", lec: "4", lab: "0", units: "4", prereq: "" },
              { code: "Forensic4", title: "Questioned Documents Examination", lec: "2", lab: "1", units: "3", prereq: "" },
              { code: "CRIM5", title: "Juvenile Delinquency and Juvenile Justice System", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "Forensic5", title: "Lie Detection Techniques", lec: "2", lab: "1", units: "3", prereq: "" },
              { code: "CDI5", title: "Technical English 1 (Technical Report Writing and Presentation)", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CDI6", title: "Fire Protection and Arson Investigation", lec: "3", lab: "0", units: "3", prereq: "" }
            ],
            totalUnits: { lec: "20", lab: "2", total: "22" }
          }
        ]
      },
      {
        year: "FOURTH YEAR",
        semesters: [
          {
            semester: "FOURTH YEAR - 1st Semester",
            subjects: [
              { code: "Crim Pract", title: "Internship (On-Job-Training 1)", lec: "3", lab: "270", units: "3", prereq: "270 Field Hours" },
              { code: "CA3", title: "Therapeutic Modalities", lec: "2", lab: "0", units: "2", prereq: "" },
              { code: "CJL5", title: "Evidence", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CRIM6", title: "Dispute Resolution and Crises/Incidents Managements", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CRIM7", title: "Criminological Research I (Research Methods with Applied Statistics)", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CDI7", title: "Vice and Drugs Education and Control", lec: "3", lab: "0", units: "3", prereq: "" }
            ],
            totalUnits: { lec: "17", lab: "270", total: "17" }
          },
          {
            semester: "FOURTH YEAR - 2nd Semester",
            subjects: [
              { code: "Crim Pract", title: "Internship (On-the-Job Training)", lec: "3", lab: "270", units: "3", prereq: "270 Field Hrs." },
              { code: "Forensic6", title: "Forensic Ballistics", lec: "2", lab: "1", units: "3", prereq: "" },
              { code: "CJL6", title: "Criminal Procedure and Court Testimony", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CRIM8", title: "Criminology Research (Thesis Writing and Presentation)", lec: "3", lab: "0", units: "3", prereq: "" },
              { code: "CDI8", title: "Technical English 2 (Legal Forms)", lec: "3", lab: "0", units: "2", prereq: "" },
              { code: "CDI9", title: "Introduction to Cybercrime and Environmental Laws and Protection", lec: "2", lab: "1", units: "3", prereq: "" }
            ],
            totalUnits: { lec: "16", lab: "272", total: "17" }
          }
        ]
      }
    ],
    summary: {
      groups: [
        { name: "I. General Education:", units: "27" },
        { name: "II. Elective Courses:", units: "12" },
        { name: "III. Mandated Courses:", units: "3" },
        { name: "IV. Additional GE Courses:", units: "3" },
        { name: "V. Physical Education (Path Fit)", units: "8" },
        { name: "VI. NSTP (ROTC)", units: "6" },
        { name: "VII. Professional Courses", units: "19" },
        { name: "VIII. Core Courses", units: "105" },
        { name: "IX. Institutional", units: "4" }
      ],
      totalUnits: "187",
      electives: [
        "EC1 Basic Computer",
        "EC2 Drugs Education",
        "EC3 Speech Communication",
        "EC4 Gender and Society"
      ]
    }
  };

  const facultyData = {
  title: "BSCRIM Faculty",
  description: "Meet our distinguished faculty members in the Criminology program who bring extensive academic expertise and professional experience to provide quality education and mentorship.",
  faculty: [
    {
      name: "Analie T. Casido",
      position: "Associate Professor",
      education: "Doctor of Philosophy in Criminology, Master of Science in Criminology, Bachelor of Science in Criminology",
      expertise: ["Crime Detection", "Forensic Science", "Criminal Investigation", "Criminalistics"],
      experience: "15 years of teaching experience in criminology, former law enforcement consultant, published researcher in criminal justice journals."
    },
    {
      name: "Peter Jason L. Campo",
      position: "Assistant Professor",
      education: "Master of Science in Criminology, Bachelor of Science in Criminology, Licensed Criminologist",
      expertise: ["Criminal Law", "Criminal Procedure", "Correctional Administration", "Juvenile Delinquency"],
      experience: "12 years in academic instruction, practicing criminologist, active member of Philippine Criminology Research Association."
    },
    {
      name: "Edmond B. Bautista",
      position: "Assistant Professor",
      education: "Master of Arts in Criminal Justice, Bachelor of Science in Criminology, Certified Crime Scene Investigator",
      expertise: ["Crime Scene Investigation", "Forensic Photography", "Traffic Management", "Police Administration"],
      experience: "10 years teaching experience, former police officer with field experience, crime scene investigation specialist."
    }
  ]
};

  return (
    <div className="criminology-program">
      {/* Hero Section */}
      <div className="program-hero">
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              <h1 className="program-title">{programData.name}</h1>
              <p className="program-tagline">Shaping Future Guardians of Justice and Public Safety</p>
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
                <div className="curriculum-subtitle">BSCRIM CURRICULUM</div>
                <div className="effective-year">
                  EFFECTIVE ACADEMIC YEAR: {curriculumData.effectiveYear}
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
                                    <th>GRADES</th>
                                    <th>CODE</th>
                                    <th>COURSES</th>
                                    <th>LECTURE</th>
                                    <th>LABORATORY</th>
                                    <th>UNITS</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {semester.subjects.map((subject, subIndex) => (
                                    <tr key={subIndex}>
                                      <td className="subject-grade"></td>
                                      <td className="subject-code">{subject.code}</td>
                                      <td className="subject-title">{subject.title}</td>
                                      <td className="subject-lec">{subject.lec}</td>
                                      <td className="subject-lab">{subject.lab}</td>
                                      <td className="subject-units">{subject.units}</td>
                                    </tr>
                                  ))}
                                </tbody>
                                <tfoot>
                                  <tr>
                                    <td colSpan="3" className="total-label">Sub Total</td>
                                    <td className="total-lec">{semester.totalUnits.lec}</td>
                                    <td className="total-lab">{semester.totalUnits.lab}</td>
                                    <td className="total-units">{semester.totalUnits.total}</td>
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
                <div className="summary-content centered-summary">
                  <div className="summary-table-container">
                    <table className="summary-table">
                      <thead>
                        <tr>
                          <th>Subject Group</th>
                          <th>Elective Courses</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="subject-group-cell">
                            <div className="subject-group-list">
                              {curriculumData.summary.groups.map((group, index) => (
                                <div key={index} className="subject-group-item">
                                  <span className="group-name">{group.name}</span>
                                  <span className="group-units">{group.units}</span>
                                </div>
                              ))}
                              <div className="subject-group-item total-row">
                                <span className="group-name"><strong>Total units</strong></span>
                                <span className="group-units"><strong>{curriculumData.summary.totalUnits} units</strong></span>
                              </div>
                            </div>
                          </td>
                          <td className="electives-cell">
                            <div className="electives-list">
                              {curriculumData.summary.electives.map((elective, index) => (
                                <div key={index} className="elective-item">{elective}</div>
                              ))}
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Prepared by section */}
              <div className="signature-section">
                <div className="signature">
                  <div className="signature-name">LESLY C. TIONOSON</div>
                  <div className="signature-position">College Department Head, College of Criminal Justice</div>
                </div>
                
                <div className="signature">
                  <div className="signature-name">MARYNOL VIRGIE P. LOFRANCO</div>
                  <div className="signature-position">College Registrar</div>
                </div>
                
                <div className="signature">
                  <div className="signature-name">DR. ARNEL B. QUIÑO, PhD</div>
                  <div className="signature-position">College President</div>
                </div>
              </div>
            </div>
          )}

         {/* Careers Tab */}
{activeTab === 'careers' && (
  <div className="careers-content">
    <h2>Career Opportunities for BS Criminology Graduates</h2>
    
    <div className="careers-list">
      <div className="career-card">
        <div className="career-header">
          <h3>Law Enforcement Officer</h3>
        </div>
        <div className="career-body">
          <p className="career-description">Serve as police officers, investigators, or special agents in various law enforcement agencies, responsible for maintaining peace and order, preventing crimes, and conducting criminal investigations.</p>
          <div className="career-details">
            <div className="detail">
              <strong>Example Agencies:</strong>
              <p>Philippine National Police (PNP), National Bureau of Investigation (NBI), Bureau of Immigration (BI), Criminal Investigation and Detection Group (CIDG)</p>
            </div>
            <div className="detail">
              <strong>Industries:</strong>
              <p>Government Law Enforcement, Public Safety, Criminal Justice System</p>
            </div>
          </div>
        </div>
      </div>

      <div className="career-card">
        <div className="career-header">
          <h3>Crime Scene Investigator</h3>
        </div>
        <div className="career-body">
          <p className="career-description">Specialize in collecting, preserving, and analyzing physical evidence from crime scenes using scientific methods and forensic techniques to support criminal investigations and court proceedings.</p>
          <div className="career-details">
            <div className="detail">
              <strong>Example Agencies:</strong>
              <p>PNP Crime Laboratory, NBI Forensic Division, Local Crime Laboratory Offices, Private Investigation Firms</p>
            </div>
            <div className="detail">
              <strong>Industries:</strong>
              <p>Forensic Science, Criminal Investigation, Judicial System, Private Security</p>
            </div>
          </div>
        </div>
      </div>

      <div className="career-card">
        <div className="career-header">
          <h3>Correctional Officer</h3>
        </div>
        <div className="career-body">
          <p className="career-description">Work in prisons, jails, and correctional facilities to supervise inmates, maintain security, implement rehabilitation programs, and ensure the proper administration of the correctional system.</p>
          <div className="career-details">
            <div className="detail">
              <strong>Example Agencies:</strong>
              <p>Bureau of Jail Management and Penology (BJMP), Bureau of Corrections (BuCor), Provincial and City Jails, Juvenile Rehabilitation Centers</p>
            </div>
            <div className="detail">
              <strong>Industries:</strong>
              <p>Correctional Administration, Rehabilitation Services, Social Justice, Government Corrections</p>
            </div>
          </div>
        </div>
      </div>

      <div className="career-card">
        <div className="career-header">
          <h3>Security Manager/Consultant</h3>
        </div>
        <div className="career-body">
          <p className="career-description">Design, implement, and manage security systems for private corporations, industrial facilities, residential complexes, and government installations to prevent losses and ensure safety.</p>
          <div className="career-details">
            <div className="detail">
              <strong>Example Companies:</strong>
              <p>Private Security Agencies, Corporate Security Departments, Industrial Security Firms, Security Consulting Companies</p>
            </div>
            <div className="detail">
              <strong>Industries:</strong>
              <p>Private Security, Corporate Protection, Industrial Safety, Risk Management</p>
            </div>
          </div>
        </div>
      </div>

      <div className="career-card">
        <div className="career-header">
          <h3>Criminal Profiler/Analyst</h3>
        </div>
        <div className="career-body">
          <p className="career-description">Analyze criminal behavior patterns, crime statistics, and investigative data to develop criminal profiles, predict criminal activities, and assist in solving complex criminal cases.</p>
          <div className="career-details">
            <div className="detail">
              <strong>Example Agencies:</strong>
              <p>PNP Investigation Units, NBI Behavioral Science Unit, Intelligence Agencies, Crime Research Institutions</p>
            </div>
            <div className="detail">
              <strong>Industries:</strong>
              <p>Criminal Psychology, Behavioral Analysis, Intelligence Gathering, Crime Research</p>
            </div>
          </div>
        </div>
      </div>

      <div className="career-card">
        <div className="career-header">
          <h3>Forensic Specialist</h3>
        </div>
        <div className="career-body">
          <p className="career-description">Apply scientific knowledge and techniques in areas such as ballistics, fingerprint analysis, document examination, toxicology, and DNA analysis to support criminal investigations and legal proceedings.</p>
          <div className="career-details">
            <div className="detail">
              <strong>Example Specializations:</strong>
              <p>Forensic Ballistics, Fingerprint Analysis, Questioned Documents, Forensic Chemistry, DNA Analysis, Digital Forensics</p>
            </div>
            <div className="detail">
              <strong>Industries:</strong>
              <p>Forensic Laboratories, Judicial System, Academic Research, Private Forensic Services</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="additional-roles">
      <h3>Additional Career Roles for Criminologists</h3>
      <div className="roles-list">
        <span className="role-tag">Intelligence Officer</span>
        <span className="role-tag">Anti-Drug Abuse Council Staff</span>
        <span className="role-tag">Criminologist Professor</span>
        <span className="role-tag">Victim-Witness Coordinator</span>
        <span className="role-tag">Private Investigator</span>
        <span className="role-tag">Fire Investigator</span>
        <span className="role-tag">Cybercrime Investigator</span>
        <span className="role-tag">Polygraph Examiner</span>
        <span className="role-tag">Court Officer</span>
        <span className="role-tag">Parole/Probation Officer</span>
        <span className="role-tag">Loss Prevention Manager</span>
        <span className="role-tag">Risk Assessment Analyst</span>
        <span className="role-tag">Crime Prevention Specialist</span>
        <span className="role-tag">Legal Researcher</span>
        <span className="role-tag">Customs Officer</span>
        <span className="role-tag">Immigration Officer</span>
        <span className="role-tag">Coast Guard Officer</span>
        <span className="role-tag">Military Police</span>
      </div>
    </div>
  </div>
)}

          {/* Facilities Tab - Updated with Slideshow */}
          {activeTab === 'facilities' && (
            <div className="facilities-content">
              <h2>BSCRIM Program Facilities</h2>
              <p className="facilities-description">
                Our BSCRIM program provides specialized facilities designed to simulate real-world criminal justice environments. 
                Explore our modern forensic labs, training areas, and investigative tools through our facility tour.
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
                      <i className="fas fa-microscope"></i>
                    </div>
                    <h4>Forensic Equipment</h4>
                    <p>Modern forensic tools for fingerprint analysis, DNA testing, and chemical examination</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-shield-alt"></i>
                    </div>
                    <h4>Safety Systems</h4>
                    <p>Comprehensive safety protocols and equipment for handling evidence and firearms</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-user-shield"></i>
                    </div>
                    <h4>Training Simulators</h4>
                    <p>Virtual reality and simulation equipment for tactical and investigative training</p>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-balance-scale"></i>
                    </div>
                    <h4>Legal Resources</h4>
                    <p>Complete legal library and mock courtroom for procedural practice</p>
                  </div>
                </div>
              </div>

              {/* Additional Facilities Info */}
              <div className="facilities-info">
                <h3>Laboratory Access and Safety Protocols</h3>
                <ul className="facility-list">
                  <li>
                    <i className="fas fa-clock"></i>
                    <span><strong>Operating Hours:</strong> Monday to Saturday, 7:00 AM - 8:00 PM</span>
                  </li>
                  <li>
                    <i className="fas fa-user-check"></i>
                    <span><strong>Access Control:</strong> Restricted access with ID verification and logbook system</span>
                  </li>
                  <li>
                    <i className="fas fa-hard-hat"></i>
                    <span><strong>Safety Gear:</strong> Mandatory protective equipment for all laboratory activities</span>
                  </li>
                  <li>
                    <i className="fas fa-chalkboard-teacher"></i>
                    <span><strong>Instructor Supervision:</strong> Certified instructors present during all practical exercises</span>
                  </li>
                  <li>
                    <i className="fas fa-first-aid"></i>
                    <span><strong>Emergency Response:</strong> First aid stations and emergency protocols in all facilities</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

      {/* Faculty Tab */}
{activeTab === 'faculty' && (
  <div className="faculty-content">
    <h2>{facultyData.title}</h2>
    <p className="faculty-description">{facultyData.description}</p>
    
    <div className="faculty-list">
      {facultyData.faculty.map((professor, index) => (
        <div key={index} className="faculty-card">
          <div className="faculty-header">
            <h3>{professor.name}</h3>
            <p className="faculty-position">{professor.position}</p>
          </div>
          <div className="faculty-body">
            <div className="faculty-details">
              <div className="detail">
                <strong>Education:</strong>
                <p>{professor.education}</p>
              </div>
              <div className="detail">
                <strong>Expertise:</strong>
                <div className="expertise-tags">
                  {professor.expertise.map((expertise, eIndex) => (
                    <span key={eIndex} className="expertise-tag">{expertise}</span>
                  ))}
                </div>
              </div>
              <div className="detail">
                <strong>Experience:</strong>
                <p>{professor.experience}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
)}
       {/* Admission Tab */}
{activeTab === 'admission' && (
  <div className="admission-content">
    <h2>Admission Requirements for BS Criminology</h2>
    
    <div className="admission-section">
      <h3>Basic Requirements</h3>
      <ul className="requirements-list">
        <li>High School Graduate (Grade 12) or Senior High School Graduate</li>
        <li>Good moral character certified by the school principal or guidance counselor</li>
        <li>Must pass the College Entrance Examination (CEE)</li>
        <li>Meet the minimum height requirement: 5'2" for female and 5'4" for male applicants (for board examination eligibility)</li>
        <li>No criminal record and must pass the background investigation</li>
        <li>Physically and mentally fit for criminology training</li>
        <li>At least 16 years old upon enrollment</li>
        <li>Pass the interview conducted by the College of Criminal Justice</li>
      </ul>
    </div>

    <div className="admission-section">
      <h3>Required Documents</h3>
      <ul className="documents-list">
        <li>Original and photocopy of Form 138 / Senior High School Report Card</li>
        <li>Original and photocopy of Certificate of Good Moral Character</li>
        <li>Original and photocopy of PSA/NSO Birth Certificate</li>
        <li>Two (2) copies of 2x2 recent ID pictures (white background, formal attire)</li>
        <li>One (1) copy of 1x1 recent ID picture (white background, formal attire)</li>
        <li>Certificate of Transfer Credential / Honorable Dismissal (for transferees)</li>
        <li>Medical Certificate from a licensed physician</li>
        <li>NBI Clearance (for transferees and second coursers)</li>
        <li>Drug Test Result from DOH-accredited testing center</li>
        <li>College Entrance Examination (CEE) result</li>
      </ul>
    </div>

    <div className="admission-section">
      <h3>Admission Process</h3>
      <ol className="process-list">
        <li>Submit application form online or at the Admissions Office</li>
        <li>Take the College Entrance Examination (CEE) on scheduled date</li>
        <li>Submit all required documents for evaluation</li>
        <li>Attend the scheduled interview with the College of Criminal Justice panel</li>
        <li>Complete medical examination at the designated clinic</li>
        <li>Submit drug test result from DOH-accredited center</li>
        <li>Wait for admission decision via email or text notification</li>
        <li>Pay reservation fee upon acceptance to secure slot</li>
        <li>Attend new student orientation and enrollment</li>
        <li>Complete final enrollment and attend opening of classes</li>
      </ol>
    </div>

    <div className="admission-section">
      <h3>Additional Requirements for Transferees</h3>
      <ul className="requirements-list">
        <li>Official Transcript of Records from previous college/university</li>
        <li>Course Description/s for subject/s taken from previous school</li>
        <li>Certificate of Grades with no failing marks</li>
        <li>Honorable Dismissal / Transfer Credentials</li>
        <li>Must have a General Weighted Average (GWA) of 2.5 or better</li>
        <li>No recorded disciplinary action from previous school</li>
      </ul>
    </div>

    <div className="admission-section">
      <h3>Important Dates</h3>
      <ul className="documents-list">
        <li><strong>Application Period:</strong> October to July (for next Academic Year)</li>
        <li><strong>Entrance Examination:</strong> Every Saturday, 8:00 AM - 12:00 NN</li>
        <li><strong>Interview Schedule:</strong> Mondays and Wednesdays, 1:00 PM - 4:00 PM</li>
        <li><strong>Enrollment Period:</strong> June to July (First Semester), November to December (Second Semester)</li>
        <li><strong>Start of Classes:</strong> August (First Semester), January (Second Semester)</li>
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

export default Crim;