import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.col}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>✦</span>
            <span className={styles.logoText}>maiz</span>
          </div>
          <p className={styles.about}>
            Maiz helps you find, explore and order from the best restaurants near you. Discover dining experiences tailored to your taste and budget.
          </p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Helpful Links</h4>
          <ul className={styles.linkList}>
            <li><Link href="/">Reviews</Link></li>
            <li><Link href="/">For Profiles</Link></li>
            <li><Link href="/">Bookings</Link></li>
            <li><Link href="/">Bartenders</Link></li>
            <li><Link href="/">Contact</Link></li>
            <li><Link href="/">Add Listing</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contact Us</h4>
          <ul className={styles.contactList}>
            <li>📍 123A Locate, St. in Islamabad</li>
            <li>📞 (+92) 123-456</li>
            <li>✉️ info@maizrestaurants.com</li>
          </ul>
          <div className={styles.payIcons}>
            <span className={styles.payIcon}>💳</span>
            <span className={styles.payIcon}>💰</span>
            <span className={styles.payIcon}>🏦</span>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© Maiz 2024. All Rights Reserved.</p>
        <div className={styles.socialIcons}>
          <a href="#" aria-label="Facebook">📘</a>
          <a href="#" aria-label="Twitter">🐦</a>
          <a href="#" aria-label="Instagram">📷</a>
        </div>
      </div>
    </footer>
  );
}
