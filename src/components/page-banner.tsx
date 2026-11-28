import styles from './home-banner.module.css';

/** A plain purple band with the page title, matching the front page banner's caption. */
export function PageBanner({ title }: { title: string }) {
  return (
    <header className={`${styles.banner} ${styles.pageBanner}`}>
      <div className={styles.bannerCaption}>
        <h1 className="chapter-name">{title}</h1>
      </div>
    </header>
  );
}
