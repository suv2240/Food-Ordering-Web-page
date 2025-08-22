'use client';
import { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import styles from './page.module.css';
const page = () => {
  const [isVisible, setIsVisible] = useState(false);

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

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '1000+', label: 'Projects Completed' },
    { number: '50+', label: 'Team Members' },
    { number: '99%', label: 'Client Satisfaction' }
  ];

  const values = [
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'We constantly push the boundaries of what\'s possible, embracing new technologies and creative solutions.'
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and building strong relationships with our clients and partners.'
    },
    {
      icon: '🎯',
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from our products to our customer service.'
    },
    {
      icon: '🌱',
      title: 'Growth',
      description: 'We\'re committed to continuous learning and helping our clients achieve sustainable growth.'
    }
  ];

  const team = [
    {
      name: 'Jane Smith',
      role: 'Chief Executive Officer',
      bio: 'With over 15 years of experience in tech leadership, Jane drives our strategic vision and company culture.',
      initials: 'JS'
    },
    {
      name: 'Mike Davis',
      role: 'Chief Technology Officer',
      bio: 'Mike leads our technical innovation with expertise in scalable architecture and emerging technologies.',
      initials: 'MD'
    },
    {
      name: 'Sarah Johnson',
      role: 'Head of Design',
      bio: 'Sarah creates beautiful, user-centered designs that seamlessly blend form and function.',
      initials: 'SJ'
    },
    {
      name: 'Alex Chen',
      role: 'Lead Developer',
      bio: 'Alex transforms complex ideas into elegant, performant code with attention to detail and best practices.',
      initials: 'AC'
    }
  ];

  return (
    <>
      <Head>
        <title>About Us | Your Company</title>
        <meta name="description" content="Learn about our mission, values, and the team behind our innovative solutions." />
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
                About Us
              </motion.h1>
              <motion.p 
                className={styles.heroSubtitle}
                variants={fadeInUp}
                transition={{ delay: 0.4 }}
              >
                We're passionate innovators dedicated to creating meaningful solutions that make a difference in the world.
              </motion.p>
            </div>
          </div>
          
          {/* Floating Elements */}
          <div className={`${styles.floatingElement} ${styles.floatingElement1}`}></div>
          <div className={`${styles.floatingElement} ${styles.floatingElement2}`}></div>
        </motion.section>

        {/* Main Content */}
        <div className={styles.mainContent}>
          
          {/* Our Story Section */}
          <motion.section 
            className={styles.section}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <div className={styles.storyCard}>
              <motion.h2 
                className={styles.sectionTitle}
                variants={fadeInUp}
              >
                Our Story
                <div className={styles.titleUnderline}></div>
              </motion.h2>
              
              <motion.div 
                className={styles.storyContent}
                variants={fadeInUp}
              >
                <p>
                  Founded in 2020 with a vision to transform the way people interact with technology, our company has grown from a small startup to a leading innovator in our field. We believe in the power of collaboration, creativity, and cutting-edge technology to solve real-world problems.
                </p>
                <p>
                  What started as a simple idea between friends has evolved into a mission-driven organization that serves thousands of clients worldwide. Every day, we work tirelessly to push boundaries and exceed expectations.
                </p>
              </motion.div>
            </div>
          </motion.section>

          {/* Values Section */}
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
              Our Values
            </motion.h2>
            
            <div className={styles.valuesGrid}>
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  className={styles.valueCard}
                  variants={fadeInUp}
                  whileHover={{ y: -10 }}
                >
                  <div className={styles.valueIcon}>
                    {value.icon}
                  </div>
                  <h3 className={styles.valueTitle}>{value.title}</h3>
                  <p className={styles.valueDescription}>{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Stats Section */}
          <motion.section 
            className={styles.section}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <div className={styles.statsSection}>
              <div className={styles.statsOverlay}></div>
              <div className={styles.statsContent}>
                <h2 className={styles.statsTitle}>Our Impact</h2>
                <div className={styles.statsGrid}>
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      className={styles.statItem}
                      variants={fadeInUp}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className={styles.statNumber}>{stat.number}</div>
                      <div className={styles.statLabel}>{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className={`${styles.statsDecor} ${styles.statsDecor1}`}></div>
              <div className={`${styles.statsDecor} ${styles.statsDecor2}`}></div>
            </div>
          </motion.section>

          {/* Team Section */}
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
              Meet Our Team
            </motion.h2>
            
            <div className={styles.teamGrid}>
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  className={styles.teamCard}
                  variants={fadeInUp}
                  whileHover={{ y: -10 }}
                >
                  <div className={styles.memberAvatar}>
                    {member.initials}
                  </div>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <p className={styles.memberRole}>{member.role}</p>
                  <p className={styles.memberBio}>{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* CTA Section */}
          <motion.section 
            className={styles.ctaSection}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <div className={styles.ctaCard}>
              <h2 className={styles.ctaTitle}>Ready to Work Together?</h2>
              <p className={styles.ctaDescription}>
                Let's discuss how we can help bring your vision to life with our expertise and passion for innovation.
              </p>
              <motion.a
                href="/contact"
                className={styles.ctaButton}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.a>
            </div>
          </motion.section>
        </div>
      </div>
    </>
  );
};

export default page;


/* 
Create this CSS file at: styles/About.module.css
*/