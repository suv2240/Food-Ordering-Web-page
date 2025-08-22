import React from 'react'
import styles from './Footer.module.css'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import Link from 'next/link'
const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer_top}>
        <h2 className={styles.logo}>MyApp</h2>
        <p className={styles.tagline}>
          Serving fresh ideas & delicious experiences 🍔🍕🥗
        </p>
      </div>

      <div className={styles.footer_content}>
        <div className={styles.footer_section}>
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Menu</a></li>
            <li><a href="#">Offers</a></li>
            <li> <Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className={styles.footer_section}>
          <h3>Contact</h3>
          <p>Email: support@myapp.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Kolkata, India</p>
        </div>

        <div className={styles.footer_section}>
          <h3>Follow Us</h3>
          <div className={styles.social_icons}>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className={styles.footer_bottom}>
        <p>© {new Date().getFullYear()} MyApp. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
