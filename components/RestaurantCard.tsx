'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useWishlist } from '../context/WishlistContext';
import { Restaurant } from '../types';
import styles from './RestaurantCard.module.css';

interface RestaurantCardProps {
  restaurant: Restaurant;
  showBadge?: boolean;
}

export default function RestaurantCard({ restaurant, showBadge }: RestaurantCardProps) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const router = useRouter();
  const wishlisted = isWishlisted(restaurant.id);

  const renderStars = (rating: number) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let stars = '';
    for (let i = 0; i < full; i++) stars += '★';
    if (half) stars += '½';
    return stars;
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.image} loading="lazy" />
        {restaurant.isSponsored && <span className={styles.sponsored}>Sponsored</span>}
        {showBadge && restaurant.badge && (
          <span className={styles.badge}>{restaurant.badge}</span>
        )}
        <button
          className={`${styles.heartBtn} ${wishlisted ? styles.hearted : ''}`}
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
            e.preventDefault();
            toggleWishlist(restaurant.id);
          }}
          aria-label="Save to wishlist"
        >
          {wishlisted ? '❤️' : '🤍'}
        </button>
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>
          <Link href={`/restaurant/${restaurant.id}`}>{restaurant.name}</Link>
        </h3>
        <p className={styles.cuisine}>{restaurant.cuisine}</p>
        <div className={styles.meta}>
          <span className={styles.stars}>{renderStars(restaurant.rating)}</span>
          <span className={styles.rating}>{restaurant.rating}</span>
          <span className={styles.reviews}>({restaurant.reviews})</span>
          <span className={styles.price}>{restaurant.priceRange}</span>
        </div>
        <div className={styles.actions}>
          <button
            className={styles.orderBtn}
            onClick={() => router.push(`/restaurant/${restaurant.id}`)}
          >
            Order Now
          </button>
          <button
            className={styles.reserveBtn}
            onClick={() => router.push(`/restaurant/${restaurant.id}?tab=reserve`)}
          >
            Reserve Table
          </button>
        </div>
      </div>
    </div>
  );
}
