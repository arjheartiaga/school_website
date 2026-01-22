// src/pages/Alumni/ShareStory.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ShareStory.css';

const ShareStory = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    graduationYear: '',
    degreeProgram: '',
    currentOccupation: '',
    testimonial: '',
    email: '',
    phone: '',
    linkedin: '',
    photo: null,
    agreeToTerms: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const degreePrograms = [
    'BS in Information Systems',
    'BS in Criminology',
    'BS in Tourism Management',
    'BS in Teacher Education',
    'Other'
  ];

  const graduationYears = Array.from({ length: 20 }, (_, i) => new Date().getFullYear() - i);

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Form submitted:', formData);
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      graduationYear: '',
      degreeProgram: '',
      currentOccupation: '',
      testimonial: '',
      email: '',
      phone: '',
      linkedin: '',
      photo: null,
      agreeToTerms: false
    });
    setSubmitted(false);
  };

  const handleBackClick = () => {
    navigate(-1); // Go back to previous page
  };

  if (submitted) {
    return (
      <div className="share-story-page">
        <div className="success-container">
          <div className="success-content">
            <div className="success-icon">🎉</div>
            <h1>Thank You for Sharing Your Story!</h1>
            <p>Your testimonial has been successfully submitted and is under review. We'll notify you once it's published on our alumni page.</p>
            <div className="success-actions">
              <button onClick={handleReset} className="btn-primary">
                Share Another Story
              </button>
              <button onClick={handleBackClick} className="btn-secondary">
                Back to Alumni Page
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="share-story-page">
      {/* Hero Section */}
      <section className="share-story-hero">
        <div className="container">
          <div className="hero-content-share">
            <button 
              className="back-arrow"
              onClick={handleBackClick}
              aria-label="Go back"
            >
              ← 
            </button>
            <h1>Share Your DTC Story</h1>
            <p>Inspire current students and fellow alumni by sharing your journey after graduation</p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="share-story-form-section">
        <div className="container">
          <div className="form-container">
            <div className="form-header">
              <h2>Tell Us Your Story</h2>
              <p>Fill out the form below to share your experience and achievements</p>
            </div>

            <form onSubmit={handleSubmit} className="story-form">
              {/* Personal Information */}
              <div className="form-section">
                <h3>Personal Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="graduationYear">Graduation Year *</label>
                    <select
                      id="graduationYear"
                      name="graduationYear"
                      value={formData.graduationYear}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Graduation Year</option>
                      {graduationYears.map(year => (
                        <option key={year} value={year}>Batch {year}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="degreeProgram">Degree Program *</label>
                    <select
                      id="degreeProgram"
                      name="degreeProgram"
                      value={formData.degreeProgram}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Degree Program</option>
                      {degreePrograms.map(program => (
                        <option key={program} value={program}>{program}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="currentOccupation">Current Occupation</label>
                    <input
                      type="text"
                      id="currentOccupation"
                      name="currentOccupation"
                      value={formData.currentOccupation}
                      onChange={handleInputChange}
                      placeholder="What do you do now?"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="form-section">
                <h3>Contact Information (Optional)</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+63 XXX XXX XXXX"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="linkedin">LinkedIn Profile</label>
                    <input
                      type="url"
                      id="linkedin"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleInputChange}
                      placeholder="https://linkedin.com/in/yourprofile"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="photo">Profile Photo</label>
                    <input
                      type="file"
                      id="photo"
                      name="photo"
                      onChange={handleInputChange}
                      accept="image/*"
                      className="file-input"
                    />
                    <small>Optional: Upload a professional photo</small>
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div className="form-section">
                <h3>Your Story</h3>
                <div className="form-group">
                  <label htmlFor="testimonial">Share Your Experience *</label>
                  <textarea
                    id="testimonial"
                    name="testimonial"
                    value={formData.testimonial}
                    onChange={handleInputChange}
                    required
                    rows="8"
                    placeholder="Tell us about your journey after DTC. You could share:
• How DTC prepared you for your career
• Memorable experiences during your studies
• Achievements you're proud of
• Advice for current students
• How you're making a difference in your field"
                    maxLength="2000"
                  ></textarea>
                  <div className="character-count">
                    {formData.testimonial.length}/2000 characters
                  </div>
                </div>
              </div>

              {/* Terms and Submission */}
              <div className="form-section">
                <div className="terms-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleInputChange}
                      required
                    />
                    <span className="checkmark"></span>
                    I agree to have my story published on the DTC website and social media platforms
                  </label>
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={isSubmitting || !formData.agreeToTerms}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner"></span>
                        Submitting...
                      </>
                    ) : (
                      'Share My Story'
                    )}
                  </button>
                  
                  <button
                    type="button"
                    onClick={handleReset}
                    className="reset-btn"
                  >
                    Reset Form
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Guidelines Sidebar */}
          <div className="guidelines-sidebar">
            <div className="guidelines-card">
              <h3>📝 Story Guidelines</h3>
              <ul>
                <li>Share authentic and inspiring experiences</li>
                <li>Focus on how DTC impacted your journey</li>
                <li>Keep it positive and constructive</li>
                <li>Respect privacy and confidentiality</li>
                <li>Stories will be reviewed before publishing</li>
              </ul>
            </div>

            <div className="benefits-card">
              <h3>🌟 Why Share Your Story?</h3>
              <ul>
                <li>Inspire current DTC students</li>
                <li>Connect with fellow alumni</li>
                <li>Showcase your achievements</li>
                <li>Give back to the DTC community</li>
                <li>Build your professional network</li>
              </ul>
            </div>

            <div className="contact-card">
              <h3>❓ Need Help?</h3>
              <p>Contact our Alumni Relations Office:</p>
              <p>📧 alumni@dtc.edu.ph</p>
              <p>📞 (032) 123-4567</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShareStory;