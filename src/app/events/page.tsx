import type { Metadata } from 'next';
import { PageBanner } from '@/components/page-banner';
import { Text } from '@/components/text';
import { events } from '@/lib/content';
import styles from './events.module.css';

export const metadata: Metadata = { title: 'Events' };

function Photo({ src, className }: { src: string; className?: string }) {
  if (!src) return <div className={`${className ?? ''} ${styles.noPhoto}`} aria-hidden="true" />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={src} alt="" loading="lazy" />;
}

export default function Events() {
  const upcoming = events.filter(event => event.is_upcoming);
  const others = events.filter(event => !event.is_upcoming);

  return (
    <>
      <PageBanner title="Events" photo="/images/events/first-tabling.jpg" width={1600} height={1426} position="50% 40%" />

      {upcoming.length > 0 && (
        <section className={styles.upcoming} aria-label="Upcoming events">
          <Text as="h2" className={styles.sectionTitle}>
            {upcoming.length > 1 ? 'Upcoming Events' : 'Upcoming Event'}
          </Text>
          <div className={styles.featuredList}>
            {upcoming.map(event => (
              <article key={event.id} className={styles.featured}>
                <Photo src={event.photo_url} className={styles.featuredPhoto} />
                <div className={styles.featuredBody}>
                  <h3>{event.name}</h3>
                  {(event.event_date || event.location) && (
                    <dl className={styles.details}>
                      {event.event_date && <div><dt>Date</dt><dd>{event.event_date}</dd></div>}
                      {event.location && <div><dt>Location</dt><dd>{event.location}</dd></div>}
                    </dl>
                  )}
                  {event.description && <p>{event.description}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className={styles.all} aria-label="Our events">
        <div className={styles.allInner}>
          <Text as="h2" className={styles.sectionTitle}>Our Events</Text>
          <ul className={styles.grid}>
            {others.map(event => (
              <li key={event.id} className={styles.card}>
                <Photo src={event.photo_url} className={styles.cardPhoto} />
                <div className={styles.cardBody}>
                  <h3>{event.name}</h3>
                  {event.event_date && <p className={styles.cardDate}>{event.event_date}{event.location && ` · ${event.location}`}</p>}
                  {event.description && <p>{event.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
