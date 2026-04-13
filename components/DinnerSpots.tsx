'use client';

import { useRouter } from 'next/navigation';
import RestaurantCard from './RestaurantCard';
import { restaurants } from '../data/restaurants';
import styles from './DinnerSpots.module.css';

export default function DinnerSpots() {
  const router = useRouter();
  const dinnerRestaurants = restaurants.filter(r => r.category.includes('dinner'));

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>Dinner Spots</h2>
          <div className={styles.headerRight}>
            <button onClick={() => router.push('/restaurants?category=dinner')} className={styles.viewAll}>View All</button>
            <button className={styles.arrowBtn}>‹</button>
            <button className={styles.arrowBtn}>›</button>
          </div>
        </div>
        <div className={styles.scroll}>
          {dinnerRestaurants.map(r => (
            <RestaurantCard key={r.id} restaurant={r} showBadge={true} />
          ))}
        </div>
      </div>
    </section>
  );
}
