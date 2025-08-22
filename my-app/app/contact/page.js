'use client';
import { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import styles from './page.module.css';

const page = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      // Reset form
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
      });
      alert('Thank you for your message! We\'ll get back to you soon.');
    }, 2000);
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email Us',
      content: 'hello@yourcompany.com',
      description: 'Send us an email anytime!'
    },
    {
      icon: '📱',
      title: 'Call Us',
      content: '+1 (555) 123-4567',
      description: 'Mon-Fri from 8am to 6pm'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      content: '123 Business St, Suite 100',
      description: 'New York, NY 10001'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      content: 'Available 24/7',
      description: 'Get instant support'
    }
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'Facebook', icon: '📘', url: '#' },
    { name: 'Instagram', icon: '📸', url: '#' }
  ];

  return (
    <>
      <Head>
        <title>Contact Us | Your Company</title>
        <meta name="description" content="Get in touch with us. We'd love to hear from you and discuss how we can help with your project." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className={styles.container}>
        {/* Hero Section */}
        <motion.section 
          className={styles.heroSection}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.heroOverlay}></div>
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <motion.h1 
                className={styles.heroTitle}
                variants={fadeInUp}
                transition={{ delay: 0.2 }}
              >
                Get In Touch
              </motion.h1>
              <motion.p 
                className={styles.heroSubtitle}
                variants={fadeInUp}
                transition={{ delay: 0.4 }}
              >
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </motion.p>
            </div>
          </div>
          
          {/* Floating Elements */}
          <div className={`${styles.floatingElement} ${styles.floatingElement1}`}></div>
          <div className={`${styles.floatingElement} ${styles.floatingElement2}`}></div>
        </motion.section>

        {/* Main Content */}
        <div className={styles.mainContent}>
          
          {/* Contact Info Cards */}
          <motion.section 
            className={styles.section}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.h2 
              className={styles.centerTitle}
              variants={fadeInUp}
            >
              How Can We Help?
            </motion.h2>
            
            <div className={styles.contactGrid}>
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className={styles.contactCard}
                  variants={fadeInUp}
                  whileHover={{ y: -10 }}
                >
                  <div className={styles.contactIcon}>
                    {info.icon}
                  </div>
                  <h3 className={styles.contactTitle}>{info.title}</h3>
                  <p className={styles.contactContent}>{info.content}</p>
                  <p className={styles.contactDescription}>{info.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Contact Form and Map Section */}
          <motion.section 
            className={styles.section}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <div className={styles.contactFormSection}>
              {/* Contact Form */}
              <motion.div 
                className={styles.formContainer}
                variants={fadeInUp}
              >
                <div className={styles.formCard}>
                  <h3 className={styles.formTitle}>Send us a Message</h3>
                  <p className={styles.formSubtitle}>
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                  
                  <form onSubmit={handleSubmit} className={styles.contactForm}>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel} htmlFor="name">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={styles.formInput}
                          required
                          placeholder="John Doe"
                        />
                      </div>
                      
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel} htmlFor="email">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={styles.formInput}
                          required
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel} htmlFor="company">
                          Company
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className={styles.formInput}
                          placeholder="Your Company"
                        />
                      </div>
                      
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel} htmlFor="subject">
                          Subject *
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className={styles.formSelect}
                          required
                        >
                          <option value="">Select a subject</option>
                          <option value="general">General Inquiry</option>
                          <option value="support">Technical Support</option>
                          <option value="sales">Sales</option>
                          <option value="partnership">Partnership</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className={styles.formGroup}>
                      <label className={styles.formLabel} htmlFor="message">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className={styles.formTextarea}
                        rows="5"
                        required
                        placeholder="Tell us about your project or how we can help you..."
                      ></textarea>
                    </div>
                    
                    <motion.button
                      type="submit"
                      className={`${styles.submitButton} ${isSubmitting ? styles.submitting : ''}`}
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isSubmitting ? (
                        <span className={styles.loadingSpinner}>
                          <span className={styles.spinner}></span>
                          Sending...
                        </span>
                      ) : (
                        'Send Message'
                      )}
                    </motion.button>
                  </form>
                </div>
              </motion.div>

              {/* Map/Info Section */}
              <motion.div 
                className={styles.mapContainer}
                variants={fadeInUp}
              >
                <div className={styles.mapCard}>
                  <h3 className={styles.mapTitle}>Visit Our Office</h3>
                  
                  {/* Placeholder Map */}
                  <div className={styles.mapPlaceholder}>
                    <div className={styles.mapIcon}>🗺️</div>
                    <p>Interactive map would go here</p>
                    <p className={styles.mapAddress}>
                      123 Business Street<br />
                      Suite 100<br />
                      New York, NY 10001
                    </p>
                  </div>
                  
                  {/* Office Hours */}
                  <div className={styles.officeHours}>
                    <h4 className={styles.hoursTitle}>Office Hours</h4>
                    <div className={styles.hoursGrid}>
                      <div className={styles.hoursItem}>
                        <span className={styles.hoursDay}>Monday - Friday</span>
                        <span className={styles.hoursTime}>8:00 AM - 6:00 PM</span>
                      </div>
                      <div className={styles.hoursItem}>
                        <span className={styles.hoursDay}>Saturday</span>
                        <span className={styles.hoursTime}>9:00 AM - 2:00 PM</span>
                      </div>
                      <div className={styles.hoursItem}>
                        <span className={styles.hoursDay}>Sunday</span>
                        <span className={styles.hoursTime}>Closed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* FAQ Section */}
          <motion.section 
            className={styles.section}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.h2 
              className={styles.centerTitle}
              variants={fadeInUp}
            >
              Frequently Asked Questions
            </motion.h2>
            
            <div className={styles.faqContainer}>
              <motion.div className={styles.faqCard} variants={fadeInUp}>
                <h4 className={styles.faqQuestion}>How quickly do you respond to inquiries?</h4>
                <p className={styles.faqAnswer}>
                  We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call us directly.
                </p>
              </motion.div>
              
              <motion.div className={styles.faqCard} variants={fadeInUp}>
                <h4 className={styles.faqQuestion}>Do you offer consultations?</h4>
                <p className={styles.faqAnswer}>
                  Yes! We offer free initial consultations to discuss your project needs and how we can help you achieve your goals.
                </p>
              </motion.div>
              
              <motion.div className={styles.faqCard} variants={fadeInUp}>
                <h4 className={styles.faqQuestion}>What information should I include in my message?</h4>
                <p className={styles.faqAnswer}>
                  Please include details about your project, timeline, budget range, and any specific requirements you have. The more information you provide, the better we can assist you.
                </p>
              </motion.div>
            </div>
          </motion.section>

          {/* Social Links Section */}
          <motion.section 
            className={styles.socialSection}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <div className={styles.socialCard}>
              <h3 className={styles.socialTitle}>Connect With Us</h3>
              <p className={styles.socialDescription}>
                Follow us on social media for updates, tips, and behind-the-scenes content.
              </p>
              <div className={styles.socialLinks}>
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    className={styles.socialLink}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className={styles.socialIcon}>{social.icon}</span>
                    <span className={styles.socialName}>{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </>
  );
};

export default page;


/* 
Create this CSS file at: styles/Contact.module.css
*/