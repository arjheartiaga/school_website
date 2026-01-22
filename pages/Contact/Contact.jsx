import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import Buttom from '../Buttom/Buttom';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ✅ HANDLE SUBMIT (INSIDE COMPONENT)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(
        "http://localhost/react_backend/contact_process.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const text = await response.text(); // SAFE
      console.log("SERVER RESPONSE:", text);

      const result = JSON.parse(text);

      if (result.success) {
        setShowAlert(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setTimeout(() => setShowAlert(false), 5000);
      } else {
        alert(result.error || "Failed to send message.");
      }
    } catch (error) {
      console.error("SUBMIT ERROR:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-overlay">
          <Container>
            <Row className="justify-content-center text-center">
              <Col lg={8}>
                <h1 className="contact-title">Contact Us</h1>
                <p className="contact-subtitle">
                  We'd love to hear from you! Whether you have questions, feedback, or inquiries, feel free to reach out.
                </p>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* Main Content */}
      <div className="contact-content-wrapper">
        <Container className="contact-container">
          <Row className="justify-content-center">
            <Col lg={10}>
              <Row>
                {/* Contact Information */}
                <Col lg={5} className="mb-4">
                  <div className="contact-info-section">
                    <h3 className="section-title">Get In Touch</h3>
                    
                    {/* Info Card */}
                    <Card className="info-card mb-3">
                      <Card.Body>
                        <div className="contact-item">
                          <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
                          <div className="contact-details">
                            <h5>Address</h5>
                            <p>Sitio Balico Poblacion Danao Bohol, Philippines 6344</p>
                          </div>
                        </div>

                        <div className="contact-item">
                          <div className="contact-icon"><i className="fas fa-phone"></i></div>
                          <div className="contact-details">
                            <h5>Phone</h5>
                            <p>0915426633</p>
                          </div>
                        </div>

                        <div className="contact-item">
                          <div className="contact-icon"><i className="fas fa-envelope"></i></div>
                          <div className="contact-details">
                            <h5>Email</h5>
                            <p>registrar2021dtc@gmail</p>
                          </div>
                        </div>

                        <div className="contact-item">
                          <div className="contact-icon"><i className="fas fa-clock"></i></div>
                          <div className="contact-details">
                            <h5>Office Hours</h5>
                            <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
                            <p>Saturday: 8:00 AM - 12:00 PM</p>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>

                    {/* Emergency Contacts */}
                    <Card className="emergency-card mb-3">
                      <Card.Body>
                        <h5 className="emergency-title">
                          <i className="fas fa-exclamation-triangle me-2"></i>
                          Emergency Contacts
                        </h5>
                        <div className="emergency-contacts">
                          <p><strong>Registrar's Office:</strong> 0915426633</p>
                          <p><strong>Student Affairs:</strong> 0915426633</p>
                          {/* <p><strong>Campus Security:</strong> 0917-123-4567</p> */}
                          <p><strong>Medical Clinic:</strong> 0915426633</p>
                        </div>
                      </Card.Body>
                    </Card>

                    {/* Social Media */}
                    <Card className="social-card">
                      <Card.Body>
                        <h5 className="cool-title">Follow Us</h5>
                        <div className="social-links">
                          <a href="https://www.facebook.com/dtcbohol" className="social-link"><i className="fab fa-facebook-f"></i></a>
                          <a href="https://instagram.com" className="social-link"><i className="fab fa-instagram"></i></a>
                          <a href="https://youtube.com" className="social-link"><i className="fab fa-youtube"></i></a>
                        </div>
                      </Card.Body>
                    </Card>
                  </div>
                </Col>

                {/* Contact Form */}
                <Col lg={7}>
                  <div className="contact-form-container">
                    <Card className="contact-form-card">
                      <Card.Body>
                        <h3 className="section-title">Send Us a Message</h3>

                        {showAlert && (
                          <Alert variant="success" className="alert-message">
                            <i className="fas fa-check-circle me-2"></i>
                            Thank you for your message! We'll get back to you soon.
                          </Alert>
                        )}

                        <Form onSubmit={handleSubmit}>
                          <Row>
                            <Col md={6}>
                              <Form.Group className="form-group">
                                <Form.Label>Full Name *</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="name"
                                  value={formData.name}
                                  onChange={handleChange}
                                  required
                                  placeholder="Enter your full name"
                                  className="form-input"
                                />
                              </Form.Group>
                            </Col>
                            <Col md={6}>
                              <Form.Group className="form-group">
                                <Form.Label>Email Address *</Form.Label>
                                <Form.Control
                                  type="email"
                                  name="email"
                                  value={formData.email}
                                  onChange={handleChange}
                                  required
                                  placeholder="Enter your email address"
                                  className="form-input"
                                />
                              </Form.Group>
                            </Col>
                          </Row>

                          <Row>
                            <Col md={6}>
                              <Form.Group className="form-group">
                                <Form.Label>Phone Number</Form.Label>
                                <Form.Control
                                  type="tel"
                                  name="phone"
                                  value={formData.phone}
                                  onChange={handleChange}
                                  placeholder="Enter your phone number"
                                  className="form-input"
                                />
                              </Form.Group>
                            </Col>
                            <Col md={6}>
                              <Form.Group className="form-group">
                                <Form.Label>Inquiry Type *</Form.Label>
                                <Form.Select
                                  name="subject"
                                  value={formData.subject}
                                  onChange={handleChange}
                                  required
                                  className="form-input"
                                >
                                  <option value="">Select inquiry type</option>
                                  <option value="admission">Admission Inquiry</option>
                                  <option value="academics">Academic Programs</option>
                                  <option value="tuition">Tuition and Fees</option>
                                  <option value="scholarship">Scholarship</option>
                                  <option value="facilities">Campus Facilities</option>
                                  <option value="other">Other Inquiry</option>
                                </Form.Select>
                              </Form.Group>
                            </Col>
                          </Row>

                          <Form.Group className="form-group">
                            <Form.Label>Message *</Form.Label>
                            <Form.Control
                              as="textarea"
                              rows={6}
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              required
                              placeholder="Please describe your inquiry in detail..."
                              className="form-input"
                            />
                          </Form.Group>

                          <Button
                            variant="primary"
                            type="submit"
                            size="lg"
                            className="submit-btn"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              <>
                                <i className="fas fa-spinner fa-spin me-2"></i>
                                Sending...
                              </>
                            ) : (
                              <>
                                <i className="fas fa-paper-plane me-2"></i>
                                Send Message
                              </>
                            )}
                          </Button>
                        </Form>
                      </Card.Body>
                    </Card>

                    {/* Quick Contacts */}
                    <Row className="mt-4">
                      <Col md={4}>
                        <Card className="quick-contact-card">
                          <Card.Body className="text-center">
                            <i className="fas fa-graduation-cap quick-icon"></i>
                            <h6>Admissions Office</h6>
                           <p className="small">registrar2021dtc@gmail<br></br>.com</p>
                            <p className="small">0915426633</p>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col md={4}>
                        <Card className="quick-contact-card">
                          <Card.Body className="text-center">
                            <i className="fas fa-book quick-icon"></i>
                            <h6>Registrar</h6>
                            <p className="small">registrar2021dtc@gmail<br></br>.com</p>
                            <p className="small">0915426633</p>
                          </Card.Body>
                        </Card>
                      </Col>
                      <Col md={4}>
                        <Card className="quick-contact-card">
                          <Card.Body className="text-center">
                            <i className="fas fa-users quick-icon"></i>
                            <h6>Student Affairs</h6>
                            <p className="small">registrar2021dtc@gmail<br></br>.com</p>
                            <p className="small">0915426633</p>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
                  </div>
                </Col>
              </Row>

              {/* Map Section */}
              <Row className="mt-5">
                <Col>
                  <Card className="mapss-card">
                    <Card.Body>
                      <h4 className="text-center mb-4">Visit Our Campus</h4>
                      <div className="mapss-containers">
                        <iframe
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.9003029867113!2d124.22446479647476!3d9.942252757376584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33aa191af57a2871%3A0x23034b8a3fab3d9f!2sDanao%20Technological%20College!5e0!3m2!1sen!2sph!4v1763709841653!5m2!1sen!2sph"
                          width="100%"
                          height="400"
                          style={{ border: 0, borderRadius: '10px' }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Danao Technological College Campus Location"
                        ></iframe>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </div>
<br></br>
      {/* Footer */}
      <div className="py-1">
        <Buttom />
      </div>
    </div>
  );
};

export default Contact;
