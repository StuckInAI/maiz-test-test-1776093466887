'use client';

import { useRouter } from 'next/navigation';
import RestaurantCard from './RestaurantCard';
import { restaurants } from '../data/restaurants';
import styles from './BrunchSpots.module.css';

export default function BrunchSpots() {
  const router = useRouter();
  const brunchRestaurants = restaurants.filter(r => r.category.includes('brunch'));

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>Brunch Spots</h2>
          <div className={styles.headerRight}>
            <button onClick={() => router.push('/restaurants?category=brunch')} className={styles.viewAll}>View All</button>
            <button className={styles.arrowBtn}>‹</button>
            <button className={styles.arrowBtn}>›</button>
          </div>
        </div>
        <div className={styles.scroll}>
          {brunchRestaurants.map(r => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
