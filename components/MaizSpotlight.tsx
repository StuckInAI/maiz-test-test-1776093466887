import Link from 'next/link';
import { restaurants } from '../data/restaurants';
import styles from './MaizSpotlight.module.css';

export default function MaizSpotlight() {
  const featured = restaurants[0];
  const spotlights = restaurants.slice(0, 3);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>Maiz Spotlight</h2>
          <button className={styles.viewAll}>View All</button>
        </div>

        <div className={styles.featuredWrap}>
          <div className={styles.featuredImage}>
            <img src={featured.image} alt={featured.name} />
          </div>
          <div className={styles.featuredContent}>
            <span className={styles.spotlightBadge}>Maiz Spotlight</span>
            <h3 className={styles.featuredTitle}>
              Discover restaurants to love in Islamabad, All in One Place.
            </h3>
            <p className={styles.featuredDesc}>
              Our beautiful guide to places you'll want to try. Great tonight - tomorrow night.
            </p>
            <Link href="/restaurants" className={styles.ctaBtn}>Explore Now</Link>
          </div>
        </div>

        <div className={styles.spotlightGrid}>
          {spotlights.map(r => (
            <div key={r.id} className={styles.spotCard}>
              <img src={r.image} alt={r.name} className={styles.spotImg} loading="lazy" />
              <div className={styles.spotInfo}>
                <span className={styles.spotBadge}>Maiz Spotlight</span>
                <p className={styles.spotTitle}>
                  Discover restaurants to love in Islamabad, All in One Place.
                </p>
                <p className={styles.spotDesc}>
                  Our beautiful guide to places you'll want to try. Great tonight - tomorrow night.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
