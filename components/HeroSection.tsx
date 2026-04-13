'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/restaurants?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={styles.heading}>Discover Restaurants, Order Food,<br />Reserve Tables.</h1>
        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="Find Restaurants, Cuisines, or Reserve Table Near You..."
            value={query}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className={styles.searchInput}
          />
          <button onClick={handleSearch} className={styles.searchBtn}>Search</button>
        </div>
      </div>
    </section>
  );
}
