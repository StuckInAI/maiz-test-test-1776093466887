'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import RestaurantCard from '../../components/RestaurantCard';
import { restaurants } from '../../data/restaurants';
import styles from './restaurants.module.css';

function RestaurantsContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = ['all', 'trending', 'top', 'hot', 'reviewed', 'dinner', 'brunch'];

  const filtered = restaurants.filter(r => {
    const matchesQuery =
      !query ||
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(query.toLowerCase()) ||
      r.location.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = activeFilter === 'all' || r.category.includes(activeFilter);
    return matchesQuery && matchesFilter;
  });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Restaurants</h1>
        {query && <p className={styles.queryText}>Results for: <strong>{query}</strong></p>}
      </div>
      <div className={styles.filters}>
        {filters.map(f => (
          <button
            key={f}
            className={`${styles.filterBtn} ${activeFilter === f ? styles.active : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <div className={styles.grid}>
        {filtered.map(r => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
        {filtered.length === 0 && (
          <div className={styles.noResults}>
            <p>No restaurants found. Try a different search.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RestaurantsPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>}>
        <RestaurantsContent />
      </Suspense>
      <Footer />
    </>
  );
}
