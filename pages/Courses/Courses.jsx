import React, { useState } from 'react';
import './Courses.css';
import Buttom from '../Buttom/Buttom';

// ===== Course Catalog Component =====
const CourseCatalog = () => {
  const departments = [
    {
      id: 'is',
      name: 'Information System',
      programs: [
        {
          id: 'bsis',
          name: 'Bachelor of Science in Information System',
          duration: '4 years',
          requirements: [
            'Complete 120 credit hours',
            'Maintain 2.5 GPA',
            'Complete capstone project',
            'Pass all major courses'
          ]
        }
      ]
    },
    {
      id: 'crim',
      name: 'Criminology',
      programs: [
        {
          id: 'bscrim',
          name: 'Bachelor of Science in Criminology',
          duration: '4 years',
          requirements: [
            'Complete 118 credit hours',
            'Maintain 2.3 GPA',
            'Complete internship',
            'Pass all major courses'
          ]
        }
      ]
    },
    {
      id: 'tourism',
      name: 'Tourism',
      programs: [
        {
          id: 'bstm',
          name: 'Bachelor of Science in Tourism Management',
          duration: '4 years',
          requirements: [
            'Complete 120 credit hours',
            'Maintain 2.3 GPA',
            'Complete internship',
            'Pass all major courses'
          ]
        }
      ]
    },
    {
      id: 'vocational',
      name: 'Vocational Teacher',
      programs: [
        {
          id: 'bttve',
          name: 'Bachelor in Technical Vocational Teacher Education Major in Food',
          duration: '4 years',
          requirements: [
            'Complete 120 credit hours',
            'Maintain 2.5 GPA',
            'Complete teaching practicum',
            'Pass all major courses'
          ]
        }
      ]
    }
  ];

  return (
    <div className="course-container">
      <div className="course-header">
        <h1 className="course-heading">2024 Course Catalog</h1>
        <p className="course-subheading">Danao Technological College</p>
      </div>

      <div className="programs-section">
        <h2 className="programs-title">Academic Programs</h2>
        <div className="programs-row">
          {departments.map(dept => (
            <div key={dept.id} className="program-card-box">
              <div className="program-card-header">
                <h3 className="program-department">{dept.name}</h3>
              </div>
              <div className="program-card-content">
                {dept.programs.map(program => (
                  <div key={program.id} className="program-details-box">
                    <h4 className="program-name">{program.name}</h4>
                    <p className="program-duration">
                      <strong>Duration:</strong> {program.duration}
                    </p>
                    <div className="program-requirements-box">
                      <strong>Requirements:</strong>
                      <ul className="program-requirements-list">
                        {program.requirements.map((req, index) => (
                          <li key={index} className="program-requirement-item">{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ===== Retention Policies Component =====
const RetentionPolicies = () => {
  const [selectedProgram, setSelectedProgram] = useState('bsis');

  const retentionPolicies = {
    bsis: {
      program: 'BS in Information Systems (BSIS)',
      policies: [
        {
          title: 'Maintain a Minimum GPA',
          description: 'Achieve and maintain a cumulative Grade Point Average (GPA) of 2.5 or higher. Failure to maintain this GPA for two consecutive semesters may result in academic probation or removal from the program.'
        },
        {
          title: 'Pass Core Courses',
          description: 'Successfully pass all core IS courses with a grade of C or higher. Failure to meet this requirement may necessitate retaking the course.'
        },
        {
          title: 'Satisfactory Progress',
          description: 'Make satisfactory progress towards degree completion by earning a minimum number of credit hours each academic year, as determined by the university.'
        },
        {
          title: 'Adherence to Code of Conduct',
          description: 'Adhere to the university\'s code of conduct and academic integrity policies. Any violation may result in disciplinary action, including removal from the program.'
        },
        {
          title: 'Regular Advising',
          description: 'Attend mandatory advising sessions each semester to ensure proper course selection and progress toward graduation.'
        }
      ]
    },
    criminology: {
      program: 'BS in Criminology',
      policies: [
        {
          title: 'Maintain a Minimum GPA',
          description: 'Achieve and maintain a cumulative GPA of 2.5 or higher. Failure to maintain this GPA for two consecutive semesters may result in academic probation or removal from the program.'
        },
        {
          title: 'Pass Core Courses',
          description: 'Successfully pass all core criminology courses with a grade of C or higher. Failure to meet this requirement may necessitate retaking the course.'
        },
        {
          title: 'Criminal Record Check',
          description: 'Maintain a clean criminal record. Any criminal charges or convictions may result in removal from the program, subject to university policy and legal regulations.'
        },
        {
          title: 'Adherence to Ethical Standards',
          description: 'Adhere to the ethical standards and professional conduct expected of criminology students and professionals. Any violation may result in disciplinary action, including removal from the program.'
        },
        {
          title: 'Regular Advising',
          description: 'Attend mandatory advising sessions each semester to ensure proper course selection and progress toward graduation.'
        }
      ]
    },
    tourism: {
      program: 'BS in Tourism Management',
      policies: [
        {
          title: 'Maintain a Minimum GPA',
          description: 'Achieve and maintain a cumulative GPA of 2.5 or higher. Failure to maintain this GPA for two consecutive semesters may result in academic probation or removal from the program.'
        },
        {
          title: 'Pass Core Courses',
          description: 'Successfully pass all core tourism management courses with a grade of C or higher. Failure to meet this requirement may necessitate retaking the course.'
        },
        {
          title: 'Professional Conduct',
          description: 'Maintain professional conduct and adhere to the standards of the hospitality and tourism industry, both in academic settings and during internships.'
        },
        {
          title: 'Internship Performance',
          description: 'Successfully complete all required internships with satisfactory evaluations from internship supervisors.'
        },
        {
          title: 'Regular Advising',
          description: 'Attend mandatory advising sessions each semester to ensure proper course selection and progress toward graduation.'
        }
      ]
    },
    vocational: {
      program: 'Bachelor in Technical Vocational Teacher Education Major in Food Service Management',
      policies: [
        {
          title: 'Maintain a Minimum GPA',
          description: 'Achieve and maintain a cumulative GPA of 2.5 or higher. Failure to maintain this GPA for two consecutive semesters may result in academic probation or removal from the program.'
        },
        {
          title: 'Pass Core Courses',
          description: 'Successfully pass all core food service management and education courses with a grade of C or higher. Failure to meet this requirement may necessitate retaking the course.'
        },
        {
          title: 'Demonstrate Competency',
          description: 'Demonstrate competency in culinary skills, teaching methodologies, and classroom management, as assessed through practical exams, teaching demonstrations, and course assignments.'
        },
        {
          title: 'Adherence to Professional Standards',
          description: 'Adhere to the professional and ethical standards expected of educators and food service professionals.'
        },
        {
          title: 'Regular Advising',
          description: 'Attend mandatory advising sessions each semester to ensure proper course selection and progress toward graduation.'
        }
      ]
    }
  };

  const programIcons = {
    bsis: '💻',
    criminology: '🔍',
    tourism: '🏨',
    vocational: '👨‍🍳'
  };

  const programColors = {
    bsis: '#1a2a6c',
    criminology: '#c0392b',
    tourism: '#27ae60',
    vocational: '#f39c12'
  };

  return (
    <div className="retention-container">
      <div className="retention-header">
        <h1 className="retention-heading">Retention Policies</h1>
        <p className="retention-subheading">Danao Technological College</p>
        <div className="retention-description">
          Policies to remain in good standing and continue in your chosen program
        </div>
      </div>

      <div className="retention-content">
        {/* Program Selection */}
        <div className="program-selection-box">
          <h2 className="program-selection-title">Select Your Program</h2>
          <div className="program-selection-buttons">
            {Object.keys(programIcons).map(key => (
              <button
                key={key}
                className={`program-select-btn ${selectedProgram === key ? 'active' : ''}`}
                onClick={() => setSelectedProgram(key)}
                style={{ borderColor: programColors[key] }}
              >
                <span className="program-select-icon">{programIcons[key]}</span>
                {key === 'bsis' ? 'Information Systems' :
                 key === 'criminology' ? 'Criminology' :
                 key === 'tourism' ? 'Tourism Management' :
                 'Vocational Teacher Education'}
              </button>
            ))}
          </div>
        </div>

        {/* Policy Display */}
        <div className="policy-display-box">
          <div 
            className="policy-header"
            style={{ backgroundColor: programColors[selectedProgram] }}
          >
            <h2 className="policy-heading">
              Retention Policy for {retentionPolicies[selectedProgram].program}
            </h2>
            <div className="policy-icon-large">{programIcons[selectedProgram]}</div>
          </div>

          <div className="policy-list-container">
            <div className="policy-intro-text">
              <p>
                To remain in good standing and continue in the {retentionPolicies[selectedProgram].program} program, students must:
              </p>
            </div>

            <div className="policies-list-box">
              {retentionPolicies[selectedProgram].policies.map((policy, index) => (
                <div key={index} className="policy-item-box">
                  <div className="policy-number">{index + 1}</div>
                  <div className="policy-details-box">
                    <h3 className="policy-title">{policy.title}</h3>
                    <p className="policy-description">{policy.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="important-notes-box">
              <h3 className="important-notes-heading">Important Notes:</h3>
              <ul className="important-notes-list">
                <li>Failure to meet these requirements may result in academic probation</li>
                <li>Students on probation have one semester to improve their standing</li>
                <li>Continuous failure to meet requirements may lead to removal from the program</li>
                <li>Appeals process is available for exceptional circumstances</li>
              </ul>
            </div>

            <div className="contact-info-box">
              <h3 className="contact-info-heading">For More Information:</h3>
              <p>
                Contact the Program Coordinator or visit the Dean's Office for detailed 
                academic advising and policy clarification.
              </p>
              <div className="contact-details-box">
                <p><strong>Email:</strong> academic.affairs@dic.edu.ph</p>
                <p><strong>Phone:</strong> (032) 123-4567</p>
                <p><strong>Office Hours:</strong> 8:00 AM - 5:00 PM (Monday to Friday)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ===== Main App Component =====
const Courses = () => {
  const [currentPage, setCurrentPage] = useState('catalog');

  return (
    <div className="courses-app">
      <nav className="courses-nav">
        <div className="nav-container-box">
          <h1 className="nav-logo">Danao Technological College</h1>
          <div className="nav-links-box">
            <button 
              className={`nav-link-btn ${currentPage === 'catalog' ? 'active' : ''}`}
              onClick={() => setCurrentPage('catalog')}
            >
              Course Catalog
            </button>
            <button 
              className={`nav-link-btn ${currentPage === 'policies' ? 'active' : ''}`}
              onClick={() => setCurrentPage('policies')}
            >
              Retention Policies
            </button>
          </div>
        </div>
      </nav>

      <main className="courses-main">
        {currentPage === 'catalog' && <CourseCatalog />}
        {currentPage === 'policies' && <RetentionPolicies />}
      </main>

      <div className="courses-footer">
        <Buttom />
      </div>
    </div>
  );
};

export default Courses;
