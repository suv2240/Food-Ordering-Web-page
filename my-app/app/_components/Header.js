'use client'
import React from 'react'
import Image from 'next/image'
import styles from './Header.module.css'
import { SignInButton,SignUpButton, UserButton, useUser } from '@clerk/nextjs'
import Link from 'next/link'
const Header = () => {
  const{ user,isSignedIn } = useUser();
  return (
    <div className={styles.header_container}>
      <Image
        src="/logo.png"
        alt="Logo"
        width={60}
        height={60}
        className={styles.logo}
      />
      <div className={styles.header_nav}>
        <ul className={styles.nav_list}>
          <li className={styles.nav_item}>
            <Link href="/">Home</Link>
          </li>
          <li className={styles.nav_item}>
            <Link href="/about">About</Link>
          </li>
          <li className={styles.nav_item}>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>

      </div>
      {isSignedIn ?
      <UserButton/>
      :
      <div className={styles.header_auth}>
        <SignInButton mode='modal'>
           <button className={styles.login_button}>Login</button>
        </SignInButton>
        <SignUpButton mode='modal'>
          <button className={styles.signup_button}>Sign Up</button>
        </SignUpButton>
      </div>
}
    </div>
  )
}

export default Header

