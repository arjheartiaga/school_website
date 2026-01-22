import React, { useState } from "react";
import "./AcadsCalendar.css";
import Buttom from '../Buttom/Buttom';

// Option 1: Import a local image (make sure to place your image in the src folder)
import dtcLogo from '../../utils/images/logo.jpg'; // Adjust the path to your actual image

const SchoolCalendar = () => {
  const [activeSemester, setActiveSemester] = useState("first");

  const firstSemesterEvents = [
    { date: "July 21–25, 2025", event: "Enrollment of Students", type: "enrollment" },
    { date: "July 28, 2025", event: "Start of Classes", type: "academic" },
    { date: "August 15, 2025", event: "Submission of CORs", type: "deadline" },
    { date: "August 21, 2025", event: "Ninoy Aquino Day", type: "holiday" },
    { date: "August 25, 2025", event: "National Heroes Day", type: "holiday" },
    { date: "September 27, 2025", event: "Midterm Exam", type: "exam" },
    { date: "October 25, 2025", event: "Prelim Exam", type: "exam" },
    { date: "December 1, 2025", event: "Bonifacio Day", type: "holiday" },
    { date: "December 15–17, 2025", event: "Final Exam", type: "exam" },
    { date: "January 2, 2026", event: "Deadline for Grades", type: "deadline" }
  ];

  const secondSemesterEvents = [
    { date: "January 5–9, 2026", event: "Enrollment of Students", type: "enrollment" },
    { date: "January 12, 2026", event: "Start of Classes", type: "academic" },
    { date: "February 14, 2026", event: "DTC Foundation Day", type: "event" },
    { date: "February 25, 2026", event: "EDSA Revolution Anniversary", type: "holiday" },
    { date: "March 20, 2026", event: "Midterm Exam", type: "exam" },
    { date: "April 3–5, 2026", event: "Holy Week", type: "holiday" },
    { date: "May 1, 2026", event: "Labor Day", type: "holiday" },
    { date: "May 14–16, 2026", event: "Final Exam", type: "exam" },
    { date: "June 12, 2026", event: "Independence Day", type: "holiday" },
    { date: "June 19, 2026", event: "Last Day of AY 2025–2026", type: "academic" }
  ];

  const months = [
    { title: "July 2025", weeks: "S M T W T F S\n1 2 3 4 5\n6 7 8 9 10 11 12\n13 14 15 16 17 18 19\n20 21 22 23 24 25 26\n27 28 29 30 31" },
    { title: "August 2025", weeks: "S M T W T F S\n1 2\n3 4 5 6 7 8 9\n10 11 12 13 14 15 16\n17 18 19 20 21 22 23\n24 25 26 27 28 29 30\n31" },
    { title: "September 2025", weeks: "S M T W T F S\n1 2 3 4 5 6\n7 8 9 10 11 12 13\n14 15 16 17 18 19 20\n21 22 23 24 25 26 27\n28 29 30" },
    { title: "October 2025", weeks: "S M T W T F S\n1 2 3 4\n5 6 7 8 9 10 11\n12 13 14 15 16 17 18\n19 20 21 22 23 24 25\n26 27 28 29 30 31" },
    { title: "January 2026", weeks: "S M T W T F S\n1 2 3\n4 5 6 7 8 9 10\n11 12 13 14 15 16 17\n18 19 20 21 22 23 24\n25 26 27 28 29 30 31" },
    { title: "February 2026", weeks: "S M T W T F S\n1 2 3 4 5 6 7\n8 9 10 11 12 13 14\n15 16 17 18 19 20 21\n22 23 24 25 26 27 28" },
    { title: "March 2026", weeks: "S M T W T F S\n1 2 3 4 5 6 7\n8 9 10 11 12 13 14\n15 16 17 18 19 20 21\n22 23 24 25 26 27 28\n29 30 31" },
    { title: "April 2026", weeks: "S M T W T F S\n1 2 3 4\n5 6 7 8 9 10 11\n12 13 14 15 16 17 18\n19 20 21 22 23 24 25\n26 27 28 29 30" },
    { title: "May 2026", weeks: "S M T W T F S\n1 2\n3 4 5 6 7 8 9\n10 11 12 13 14 15 16\n17 18 19 20 21 22 23\n24 25 26 27 28 29 30\n31" },
    { title: "June 2026", weeks: "S M T W T F S\n1 2 3 4 5 6\n7 8 9 10 11 12 13\n14 15 16 17 18 19 20\n21 22 23 24 25 26 27\n28 29 30" }
  ];

  const getEventTypeClass = (type) => {
    const typeClasses = {
      enrollment: "enrollment",
      academic: "academic",
      deadline: "deadline",
      holiday: "holiday",
      exam: "exam",
      event: "event"
    };
    return typeClasses[type] || "";
  };

  return (
    <div className="calendar-container">
      {/* Header */}
      <header className="calendar-header">
        <div className="school-logo">
          {/* Option 1: Using local image */}
          <img 
            src={dtcLogo} 
            alt="Danao Technological College Logo" 
            className="logo-image"
          />
          
    
        </div>
        <div className="header-content">
          <h1>Danao Technological College</h1>
          <p className="school-address">Sitio Baliko Poblacion, Danao, Bohol, Philippines</p>
          <div className="contact-info">
            <p1><span>Cell #: 09154246633</span></p1>
            <p1><span>Email: registrar.dtc2017@gmail.com</span></p1>
          </div>
          <h2>SCHOOL CALENDAR for School Year 2025–2026</h2>
        </div>
      </header>

      {/* Calendar Grid */}
      <div className="calendar-layout">
        {/* Left Column - First Semester Months */}
        <div className="calendar-column">
          <div className="semester-label first-semester-label">FIRST SEMESTER</div>
          {months.slice(0, 4).map((month, index) => (
            <Month key={index} title={month.title} weeks={month.weeks} />
          ))}
        </div>

        {/* Middle Column - Events */}
        <div className="events-column">
          <div className="semester-tabs">
            <button 
              className={`tab ${activeSemester === "first" ? "active" : ""}`}
              onClick={() => setActiveSemester("first")}
            >
              FIRST SEMESTER
            </button>
            <button 
              className={`tab ${activeSemester === "second" ? "active" : ""}`}
              onClick={() => setActiveSemester("second")}
            >
              SECOND SEMESTER
            </button>
          </div>

          <div className="events-list">
            {(activeSemester === "first" ? firstSemesterEvents : secondSemesterEvents).map((event, index) => (
              <div key={index} className={`event-item ${getEventTypeClass(event.type)}`}>
                <div className="event-date">{event.date}</div>
                <div className="event-details">
                  <span className="event-type">{event.type}</span>
                  <span className="event-name">{event.event}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="summary">
            <div className="summary-item">
              <span className="summary-label">First Semester Holidays:</span>
              <span className="summary-value">7</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Second Semester Holidays:</span>
              <span className="summary-value">6</span>
            </div>
          </div>
        </div>

        {/* Right Column - Second Semester Months */}
        <div className="calendar-column">
          <div className="semester-label second-semester-label">SECOND SEMESTER</div>
          {months.slice(4).map((month, index) => (
            <Month key={index} title={month.title} weeks={month.weeks} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="calendar-footer">
        <div className="signatures">
          <div className="signature">
            <p>Prepared by:</p>
            <div className="signature-line"></div>
            <p className="signature-name">MARIA FE T. LOFRANCO</p>
            <p className="signature-title">College Registrar</p>
          </div>
          <div className="signature">
            <p>Noted by:</p>
            <div className="signature-line"></div>
            <p className="signature-name">ANGEL P. GUIRO, Ph.D</p>
            <p className="signature-title">College President</p>
          </div>
          <div className="signature">
            <p>Approved by:</p>
            <div className="signature-line"></div>
            <p className="signature-name">CHEDRO-VII</p>
            <p className="signature-title">Commission on Higher Education</p>
          </div>
        </div>
      </footer>

      {/* Buttom Component */}
      <div className="py-1">
        <Buttom />
      </div>
    </div>
  );
};

// Month component
const Month = ({ title, weeks }) => (
  <div className="month">
    <h4>{title}</h4>
    <div className="calendar-days">
      {weeks.split('\n').map((week, index) => (
        <div key={index} className="week">
          {week.split(' ').map((day, dayIndex) => (
            <span 
              key={dayIndex} 
              className={`day ${day === 'S' || day === 'M' || day === 'T' || day === 'W' || day === 'T' || day === 'F' || day === 'S' ? 'day-header' : ''}`}
            >
              {day}
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default SchoolCalendar;