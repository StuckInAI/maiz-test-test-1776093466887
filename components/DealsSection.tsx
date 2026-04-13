'use client';

import { offers } from '../data/offers';
import styles from './DealsSection.module.css';

export default function DealsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>Deals, Discounts &amp; Partner Offers</h2>
          <button className={styles.viewAll}>View All</button>
        </div>
        <div className={styles.cards}>
          {offers.map(offer => (
            <div
              key={offer.id}
              className={styles.card}
              style={{ background: offer.bgColor }}
            >
              <div className={styles.cardContent}>
                <h3 className={styles.offerTitle}>{offer.title}</h3>
                <p className={styles.offerDesc}>{offer.description}</p>
                <button className={styles.ctaBtn}>Order Now</button>
              </div>
              <div className={styles.discountBadge}>{offer.discount}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
