import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaUser, FaQuestionCircle, FaClock, FaCheckCircle } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <div className="contact-container">
      {/* Header */}
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>
          Have questions, suggestions, or want to contribute? Get in touch with our team. 
          We're here to help and would love to hear from you.
        </p>
      </div>

      <div className="contact-grid">
        {/* Contact Form */}
        <div className="contact-form-container">
          <div className="contact-form">
            <h3>Send us a Message</h3>
            
            {isSubmitted ? (
              <div className="success-message" style={{
                background: 'linear-gradient(135deg, #4CAF50, #45a049)',
                color: 'white',
                padding: '1.5rem',
                borderRadius: '10px',
                marginBottom: '2rem',
                textAlign: 'center'
              }}>
                <FaCheckCircle style={{ fontSize: '2rem', marginBottom: '1rem' }} />
                <h4>Message Sent Successfully!</h4>
                <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
              </div>
            ) : null}
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">
                  <FaUser /> Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">
                  <FaEnvelope /> Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email address"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What is this regarding?"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us what's on your mind..."
                  rows="5"
                />
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner" style={{
                      width: '20px',
                      height: '20px',
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite',
                      marginRight: '10px'
                    }}></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Contact Information */}
        <div className="contact-info">
          <div className="info-card">
            <h3 style={{ marginBottom: '1.5rem' }}>Contact Information</h3>
            
            <div className="info-item">
              <div className="info-icon">
                <FaEnvelope />
              </div>
              <div className="info-content">
                <h4>Email</h4>
                <p>syakal160205@gmail.com</p>
                <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>For general inquiries</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <FaPhone />
              </div>
              <div className="info-content">
                <h4>Phone</h4>
                <p>(+62) 878 8027 4506</p>
                <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Mon-Fri, 9AM-6PM WIB</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="info-content">
                <h4>Address</h4>
                <p>Reni Jaya, Pondok Petir, Bojongsari, Depok</p>
                <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>16517, Indonesia</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon">
                <FaClock />
              </div>
              <div className="info-content">
                <h4>Business Hours</h4>
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="faq-section">
            <h3><FaQuestionCircle /> Frequently Asked Questions</h3>
            <div className="faq-list">
              <div className="faq-item">
                <h5>Can I submit my own review?</h5>
                <p>Yes! We welcome user submissions. Email us your review and we might feature it on our website with proper credit.</p>
              </div>
              
              <div className="faq-item">
                <h5>How often are reviews updated?</h5>
                <p>We post new reviews every week and update existing ones as needed. Follow us on social media for updates.</p>
              </div>
              
              <div className="faq-item">
                <h5>Do you review TV shows?</h5>
                <p>Currently, we focus only on movies, but we plan to expand to TV shows and series in the near future.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="map-container">
        <div style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, var(--light-gray), var(--medium-gray))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--dark-gray)'
        }}>
          <div style={{ textAlign: 'center' }}>
            <FaMapMarkerAlt style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.5 }} />
            <h3>Our Location</h3>
            <p>Pamulang, Tangerang Selatan</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;