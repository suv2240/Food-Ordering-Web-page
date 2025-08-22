import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Offer.module.css';
const Offer = () => {
  return (
    <div className={styles.offer_container}>
      <div className={styles.offer_text}>
        <h2>Special Offer</h2>
        <p>Get 20% off your first purchase!</p>
        <button className={styles.offer_button}><Link href="/menu">Claim Offer</Link></button>
      </div>
     <Image
        src="/Offer.png"
        alt="Special Offer"
        width={200}
        height={200}
        className={styles.offer_image}
      />
    </div>
  )
}

export default Offer
