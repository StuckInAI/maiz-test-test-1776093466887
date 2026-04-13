import styles from './RestaurantPlatformBanner.module.css';

export default function RestaurantPlatformBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <h2 className={styles.heading}>
            Restaurateurs! Discover The World's Most Complete Restaurant Platform.
          </h2>
          <div className={styles.appBtns}>
            <button className={styles.appBtn}>
              <span className={styles.appIcon}>🍎</span> App Store
            </button>
            <button className={styles.appBtn}>
              <span className={styles.appIcon}>▶</span> Google Play
            </button>
          </div>
        </div>
        <div className={styles.imageWrap}>
          <div className={styles.mockup}>📱</div>
        </div>
      </div>
    </section>
  );
}
