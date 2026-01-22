import React from "react";

function Modal({ event, close }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <button className="close-btn" onClick={close}>×</button>

        <div className="modal-header">
          <h2>{event.title}</h2>
          <p className="modal-date">{event.date}</p>
        </div>

        <div className="modal-description-container">
          <div className="event-description">
            <p>{event.description}</p>
          </div>
        </div>

        <div className="event-details-container">
          <h3>Event Details</h3>

          <div className="detail-item">
            <strong>Category:</strong>
            <span>{event.category}</span>
          </div>

          <div className="detail-item">
            <strong>Semester:</strong>
            <span>{event.semester}</span>
          </div>
        </div>

        <div className="modal-actions">
          <button className="close-modal-btn" onClick={close}>
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

export default Modal;
