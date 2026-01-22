import React from 'react';
import './History.css';
import 'bootstrap/dist/css/bootstrap.min.css';
const History = () => {
  return (
    <div className="history-section">
      <div className="container py-5">
        <div className="row">
          {/* LEFT SIDE */}
          <div className="col-12 col-lg-4 left-side d-flex flex-column justify-content-start align-items-center text-center mb-5 mb-lg-0">
            
            {/* TITLE + INTRO (nasa itaas na) */}
            <div className="mt-0 mb-5">
              <h2 className="history-title">
                <span className="green-bar">|</span> DTC HISTORY
              </h2>
              <p className="history-intro">
                Discover DTC's inspiring journey — a young institution born from local initiative, 
                committed to empowering the community through education and opportunity.
              </p>
            </div>

            {/* STATS */}
            <div className="stats">
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-4">
                <div>
                  <h1 className="stat-number text-success">2</h1>
                  <p className="stat-label">Years</p>
                </div>
                <div>
                  <h1 className="stat-number text-secondary">2021</h1>
                  <p className="stat-label">Year Founded</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-12 col-lg-8 history-content">
            <p>
              Danao Technological College (DTC) is a newly established public technical-vocational institution 
              in Danao, Bohol, founded through the support of the Local Government Unit (LGU) of Danao 
              to provide accessible higher education and develop local human resources. While a specific founding 
              date isn't given, records from August 2021 indicate it was a relatively new institution with 
              approved programs being evaluated for institutional recognition at that time.
            </p>
            <p>
              <strong>Local Government Initiative:</strong> The establishment of DTC was a concerted effort by 
              the LGU of Danao to provide quality technical education, with the LGU providing support in 
              establishing the college and sponsoring local students.
            </p>
            <p>
              <strong>Focus on Community Development:</strong> The college's ultimate goal is to improve 
              the economic conditions of Danao families by providing students with the skills and opportunities 
              for employment after graduation, contributing to the community's development.
            </p>
            <p>
              <strong>Recent Establishment:</strong> News reports from 2023 highlight ongoing evaluations for 
              institutional recognition of its programs, suggesting its official establishment as a college 
              is a recent development.
            </p>
            <p>
              <strong>Support and Recognition:</strong> The college received positive feedback and appreciation 
              from regional evaluators for the efforts of its management and personnel in establishing the 
              institution and supporting students through the local government scholarship program.
            </p>
            <p>
              <strong>Milestone Event:</strong> In June 2025, DTC celebrated its first-ever Graduation Ball, 
              marking a significant milestone as its first cohort of graduates completed their studies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;
