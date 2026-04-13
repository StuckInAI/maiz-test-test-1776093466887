'use client';

import { useState } from 'react';
import { useWishlist } from '../context/WishlistContext';
import { restaurants } from '../data/restaurants';
import { Restaurant } from '../types';
import styles from './GreatFoodSection.module.css';
import Link from 'next/link';

function RankList({ title, icon, category, bgColor }: { title: string; icon: string; category: string; bgColor: string }) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const items = restaurants.filter(r => r.category.includes(category)).slice(0, 4);

  return (
    <div className={styles.rankList}>
      <div className={styles.rankHeader} style={{ background: bgColor }}>
        <span className={styles.rankIcon}>{icon}</span>
        <span className={styles.rankTitle}>{title}</span>
      </div>
      <div className={styles.rankItems}>
        {items.map(r => (
          <div key={r.id} className={styles.rankItem}>
            <img src={r.image} alt={r.name} className={styles.rankImg} loading="lazy" />
            <div className={styles.rankInfo}>
              <Link href={`/restaurant/${r.id}`} className={styles.rankName}>{r.name}</Link>
              <p className={styles.rankCuisine}>{r.cuisine}</p>
              <div className={styles.rankMeta}>
                <span className={styles.rankStar}>★</span>
                <span className={styles.rankRating}>{r.rating}</span>
                <span className={styles.rankReviews}>({r.reviews})</span>
              </div>
            </div>
            <button
              className={`${styles.likeBtn} ${isWishlisted(r.id) ? styles.liked : ''}`}
              onClick={() => toggleWishlist(r.id)}
            >
              {isWishlisted(r.id) ? '❤️' : '🤍'}
            </button>
          </div>
        ))}
      </div>
      <button className={styles.viewAllBtn}>View All</button>
    </div>
  );
}

export default function GreatFoodSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 className={styles.title}>Great food is closer than you think</h2>
          <p className={styles.subtitle}>Explore delicious eateries and order from top-rated tables.</p>
        </div>
        <div className={styles.columns}>
          <RankList title="Going On Top" icon="⚡" category="top" bgColor="#e8383d" />
          <RankList title="Hot On Maiz" icon="🔥" category="hot" bgColor="#ff6b35" />
          <RankList title="Most Reviewed" icon="⭐" category="reviewed" bgColor="#f5a623" />
        </div>
      </div>
    </section>
  );
}
