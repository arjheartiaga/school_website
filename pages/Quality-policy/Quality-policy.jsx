import React from 'react';
import './Quality-policy.css';
import Buttom from "../Buttom/Buttom";

const QualityPolicy = ({ schoolName = "Danao Technological College" }) => {
  const qualityCommitments = [
    { 
      title: "Academic Excellence", 
      description: "Regular curriculum review and enhancement, competent faculty, modern teaching methods"
    },
    { 
      title: "Student-Centered Approach", 
      description: "Inclusive education, comprehensive support services, safe learning environment"
    },
    { 
      title: "Faculty Development", 
      description: "Professional development programs, research opportunities, competitive benefits"
    },
    { 
      title: "Infrastructure Resources", 
      description: "State-of-the-art facilities, modern laboratories, comprehensive digital resources"
    },
    { 
      title: "Stakeholder Engagement", 
      description: "Industry partnerships, community involvement, alumni network development"
    },
    { 
      title: "Continuous Improvement", 
      description: "Quality assurance, data-driven decisions, innovation in education"
    },
    { 
      title: "DTC Assistant", 
      description: "AI-powered support system, 24/7 academic guidance, streamlined processes"
    }
  ];

  const qualityObjectives = [
    { goal: "Graduate Competence", target: "Ensure 90% of graduates meet industry standards" },
    { goal: "Faculty Qualification", target: "Maintain 100% of faculty with required credentials" },
    { goal: "Student Satisfaction", target: "Achieve at least 85% student satisfaction rate" },
    { goal: "Resource Adequacy", target: "Ensure 95% availability of learning resources" },
    { goal: "Community Impact", target: "Implement at least 10 community extension programs annually" }
  ];

  const implementationFramework = [
    { role: "Leadership Commitment", description: "The School Administration shall provide necessary resources and support for quality implementation." },
    { role: "Faculty Responsibility", description: "All academic staff shall adhere to quality standards in teaching and student development." },
    { role: "Student Participation", description: "Students are encouraged to actively participate in quality improvement initiatives." },
    { role: "Regular Monitoring", description: "Quality performance shall be reviewed quarterly and annually." }
  ];

  return (
    <div className="quality-policy">
      {/* Header Section */}
      <div className="policy-header">
        <div className="container">
          <h1>Quality Policy for {schoolName}</h1>
          <div className="header-decoration"></div>
        </div>
      </div>

      <div className="container">
        {/* Policy Statement */}
        <div className="policy-statement-section">
          <h2>Policy Statement</h2>
          <div className="statement-card">
            <p className="statement-text">
              {schoolName} is committed to providing quality education that fosters academic excellence, 
              character formation, and holistic development of students through innovative teaching, 
              research, and community engagement.
            </p>
          </div>
        </div>

        {/* Our Commitment to Quality - Updated to match Quality Objectives style */}
        <div className="commitment-section">
          <h2>Our Commitment to Quality</h2>
          <div className="commitments-grid">
            {qualityCommitments.map((commitment, index) => (
              <div key={index} className="commitment-card">
                <div className="commitment-icon">
                  <span>{index + 1}</span>
                </div>
                <div className="commitment-content">
                  <h4>{commitment.title}</h4>
                  <p>{commitment.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Objectives */}
        <div className="objectives-section">
          <h2>Quality Objectives</h2>
          <div className="objectives-grid">
            {qualityObjectives.map((objective, index) => (
              <div key={index} className="objective-card">
                <div className="objective-icon">
                  <span>{index + 1}</span>
                </div>
                <div className="objective-content">
                  <h4>{objective.goal}</h4>
                  <p>{objective.target}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Implementation Framework */}
        <div className="implementation-section">
          <h2>Implementation Framework</h2>
          <div className="framework-grid">
            {implementationFramework.map((framework, index) => (
              <div key={index} className="framework-card">
                <h4>{framework.role}</h4>
                <p>{framework.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Review Section */}
        <div className="review-section">
          <div className="review-card">
            <h3>Review and Revision</h3>
            <p>
              This Quality Policy shall be reviewed annually to ensure its continuing suitability 
              and effectiveness in meeting the college's mission and vision.
            </p>
            <div className="approval-details">
              <p><strong>Approved by:</strong> College President</p>
              <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
              <p><strong>Revision:</strong> 1.0</p>
            </div>
          </div>
        </div>
      </div>
      <div className="py-1">
        <Buttom />
      </div>
    </div>
  );
};

export default QualityPolicy;