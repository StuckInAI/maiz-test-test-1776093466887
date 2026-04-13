'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { getTotalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>✦</span>
          <span className={styles.logoText}>maiz</span>
        </Link>

        <div className={styles.navLinks}>
          <Link href="/" className={styles.navLink}>Home</Link>
        </div>

        <div className={styles.navActions}>
          <Link href="/cart" className={styles.cartBtn}>
            <span className={styles.cartIcon}>🛒</span>
            {getTotalItems() > 0 && (
              <span className={styles.cartBadge}>{getTotalItems()}</span>
            )}
          </Link>
          <Link href="/login" className={styles.loginBtn}>Login</Link>
        </div>
      </div>
    </nav>
  );
}
