'use client';

import { useCart } from '../../context/CartContext';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import styles from './cart.module.css';
import Link from 'next/link';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, getSubtotal, getServiceFee, getVAT, getTotal, orderType } = useCart();

  return (
    <>
      <Navbar />
      <div className={styles.page}>
        <h1 className={styles.title}>Your Cart</h1>
        {cartItems.length === 0 ? (
          <div className={styles.empty}>
            <p>Your cart is empty.</p>
            <Link href="/" className={styles.browseBtn}>Browse Restaurants</Link>
          </div>
        ) : (
          <div className={styles.content}>
            <div className={styles.items}>
              {cartItems.map(ci => (
                <div key={ci.item.id} className={styles.item}>
                  <img src={ci.item.image} alt={ci.item.name} className={styles.itemImg} />
                  <div className={styles.itemInfo}>
                    <p className={styles.itemName}>{ci.item.name}</p>
                    <p className={styles.itemDesc}>{ci.item.description}</p>
                    <p className={styles.itemPrice}>Rs. {ci.item.price.toLocaleString()}</p>
                  </div>
                  <div className={styles.qtyControls}>
                    <button onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)}>−</button>
                    <span>{ci.quantity}</span>
                    <button onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)}>+</button>
                  </div>
                  <button className={styles.removeBtn} onClick={() => removeFromCart(ci.item.id)}>✕</button>
                </div>
              ))}
            </div>
            <div className={styles.summary}>
              <h2>Order Summary</h2>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>Rs. {getSubtotal().toLocaleString()}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Service Fee</span>
                <span>Rs. {getServiceFee().toLocaleString()}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>VAT</span>
                <span>Rs. {getVAT().toLocaleString()}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.total}`}>
                <span>Total</span>
                <span>Rs. {getTotal().toLocaleString()}</span>
              </div>
              <button className={styles.checkoutBtn}>Confirm Payment &amp; Address</button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
