'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import RestaurantCard from './RestaurantCard';
import { restaurants } from '../data/restaurants';
import styles from './TopRestaurants.module.css';

export default function TopRestaurants() {
  const router = useRouter();
  const topRestaurants = restaurants.filter(r => r.isSponsored).slice(0, 6);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Top Restaurants Near You</h2>
          </div>
          <div className={styles.headerRight}>
            <button onClick={() => router.push('/restaurants')} className={styles.viewAll}>View All</button>
            <span className={styles.arrows}>
              <button className={styles.arrowBtn}>‹</button>
              <button className={styles.arrowBtn}>›</button>
            </span>
          </div>
        </div>
        <div className={styles.scroll}>
          {topRestaurants.map(r => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
