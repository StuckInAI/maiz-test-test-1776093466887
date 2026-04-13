'use client';

import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Restaurant, MenuItem, OrderType } from '../types';
import { getMenuByRestaurant, getMenuCategories } from '../data/menu';
import ReservationForm from './ReservationForm';
import styles from './RestaurantDetailClient.module.css';
import Link from 'next/link';

interface Props {
  restaurant: Restaurant;
}

export default function RestaurantDetailClient({ restaurant }: Props) {
  const { cartItems, addToCart, updateQuantity, getSubtotal, getServiceFee, getVAT, getTotal, orderType, setOrderType } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [activeTab, setActiveTab] = useState<'menu' | 'reserve' | 'info'>('menu');
  const [activeCategory, setActiveCategory] = useState<string>('');

  const menuItems = getMenuByRestaurant(restaurant.id);
  const categories = getMenuCategories(restaurant.id);
  const currentCategory = activeCategory || (categories[0] || '');

  const getCartQuantity = (itemId: string) => {
    const ci = cartItems.find(c => c.item.id === itemId);
    return ci ? ci.quantity : 0;
  };

  const renderStars = (rating: number) => {
    const full = Math.floor(rating);
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < full ? '#f5a623' : '#ddd' }}>★</span>
    ));
  };

  const itemsByCategory = (category: string) =>
    menuItems.filter(m => m.category === category);

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link href="/">Home</Link>
        <span> › </span>
        <span>{restaurant.name}</span>
      </div>

      {/* Restaurant Header */}
      <div className={styles.restaurantHeader}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.restaurantImg} />
        <div className={styles.restaurantInfo}>
          <div className={styles.ratingRow}>
            <span className={styles.stars}>{renderStars(restaurant.rating)}</span>
            <span className={styles.ratingText}>Awesome ({restaurant.rating})</span>
          </div>
          <h1 className={styles.restaurantName}>{restaurant.name}</h1>
          <p className={styles.cuisineType}>{restaurant.cuisine}</p>
          <div className={styles.locationRow}>
            <span className={styles.locationIcon}>📍</span>
            <span className={styles.locationText}>{restaurant.location}</span>
          </div>
          <div className={styles.actionButtons}>
            <button className={styles.shareBtn}>🔗 Share</button>
            <button
              className={`${styles.saveBtn} ${isWishlisted(restaurant.id) ? styles.saved : ''}`}
              onClick={() => toggleWishlist(restaurant.id)}
            >
              {isWishlisted(restaurant.id) ? '❤️ Saved' : '🤍 Save'}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabsBar}>
        <button
          className={`${styles.tab} ${activeTab === 'menu' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('menu')}
        >
          Menu
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'reserve' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('reserve')}
        >
          Reserve Table
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'info' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('info')}
        >
          Restaurant Info
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'menu' && (
        <div className={styles.menuSection}>
          {/* Category Tabs */}
          <div className={styles.categoryTabs}>
            {categories.map(cat => (
              <button
                key={cat}
                className={`${styles.catTab} ${currentCategory === cat ? styles.activeCatTab : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu + Cart layout */}
          <div className={styles.menuLayout}>
            {/* Menu Items */}
            <div className={styles.menuItems}>
              {categories.map(cat => (
                <div key={cat} id={`cat-${cat}`} className={styles.categorySection}>
                  <h2 className={styles.catTitle}>{cat}</h2>
                  <div className={styles.itemsGrid}>
                    {itemsByCategory(cat).map(item => (
                      <MenuItemCard
                        key={item.id}
                        item={item}
                        quantity={getCartQuantity(item.id)}
                        onAdd={() => addToCart(item)}
                        onIncrease={() => updateQuantity(item.id, getCartQuantity(item.id) + 1)}
                        onDecrease={() => updateQuantity(item.id, getCartQuantity(item.id) - 1)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Panel */}
            <div className={styles.cartPanel}>
              <div className={styles.orderTypeToggle}>
                {(['delivery', 'dine-in', 'pickup'] as OrderType[]).map(type => (
                  <button
                    key={type}
                    className={`${styles.orderTypeBtn} ${orderType === type ? styles.activeOrderType : ''}`}
                    onClick={() => setOrderType(type)}
                  >
                    {type === 'delivery' ? 'Delivery' : type === 'dine-in' ? 'Dine In' : 'PickUp'}
                  </button>
                ))}
              </div>

              <div className={styles.cartItems}>
                <h3 className={styles.yourItems}>Your Items</h3>
                {cartItems.length === 0 ? (
                  <p className={styles.emptyCart}>No items added yet.</p>
                ) : (
                  cartItems.map(ci => (
                    <div key={ci.item.id} className={styles.cartItem}>
                      <img src={ci.item.image} alt={ci.item.name} className={styles.cartItemImg} />
                      <div className={styles.cartItemInfo}>
                        <p className={styles.cartItemName}>{ci.item.name}</p>
                        <p className={styles.cartItemQty}>Quantity: {ci.quantity}</p>
                        <p className={styles.cartItemPrice}>Rs. {(ci.item.price * ci.quantity).toLocaleString()}</p>
                      </div>
                      <div className={styles.cartQtyControls}>
                        <button onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)}>−</button>
                        <span>{ci.quantity}</span>
                        <button onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)}>+</button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className={styles.pricingBreakdown}>
                  <div className={styles.pricingRow}>
                    <span>Subtotal</span>
                    <span>Rs. {getSubtotal().toLocaleString()}</span>
                  </div>
                  <div className={styles.pricingRow}>
                    <span>Service Fee</span>
                    <span>Rs. {getServiceFee().toLocaleString()}</span>
                  </div>
                  <div className={styles.pricingRow}>
                    <span>VAT</span>
                    <span>Rs. {getVAT().toLocaleString()}</span>
                  </div>
                  <div className={`${styles.pricingRow} ${styles.totalRow}`}>
                    <span>Total</span>
                    <span className={styles.totalAmount}>Rs. {getTotal().toLocaleString()}</span>
                  </div>
                  <button className={styles.confirmBtn}>Confirm Payment &amp; Address</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reserve' && (
        <ReservationForm restaurantId={restaurant.id} restaurantName={restaurant.name} />
      )}

      {activeTab === 'info' && (
        <div className={styles.infoSection}>
          <h2>About {restaurant.name}</h2>
          <p>{restaurant.cuisine} restaurant located in {restaurant.location}.</p>
          <p>Rating: {restaurant.rating} out of 5 ({restaurant.reviews} reviews)</p>
          <p>Price Range: {restaurant.priceRange}</p>
        </div>
      )}
    </div>
  );
}

function MenuItemCard({
  item,
  quantity,
  onAdd,
  onIncrease,
  onDecrease,
}: {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
}) {
  return (
    <div className={styles.menuItem}>
      <img src={item.image} alt={item.name} className={styles.menuItemImg} loading="lazy" />
      <div className={styles.menuItemInfo}>
        <h4 className={styles.menuItemName}>{item.name}</h4>
        <p className={styles.menuItemDesc}>{item.description}</p>
        <div className={styles.menuItemPriceRow}>
          <span className={styles.menuItemPrice}>Rs. {item.price.toLocaleString()}</span>
          {item.originalPrice && (
            <span className={styles.menuItemOrigPrice}>Rs. {item.originalPrice.toLocaleString()}</span>
          )}
        </div>
      </div>
      <div className={styles.menuItemAction}>
        {quantity === 0 ? (
          <button className={styles.addBtn} onClick={onAdd}>+</button>
        ) : (
          <div className={styles.qtyControls}>
            <button onClick={onDecrease}>−</button>
            <span>{quantity}</span>
            <button onClick={onIncrease}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}
