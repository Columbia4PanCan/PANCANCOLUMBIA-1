import Image from 'next/image';
import styles from './home-banner.module.css';

/** The front page's purple photo banner, shorter, for the other pages. */
export function PageBanner({ title, photo, width, height, position = '50% 50%' }: {
  title: string; photo: string; width: number; height: number; position?: string;
}) {
  return (
    <header className={`${styles.banner} ${styles.pageBanner}`}>
      <Image
        className={styles.bannerPhoto}
        src={photo}
        alt=""
        width={width}
        height={height}
        style={{ objectPosition: position }}
        loading="eager"
      />
      <div className={styles.bannerCaption}>
        <h1 className="chapter-name">{title}</h1>
      </div>
    </header>
  );
}
