import type { Metadata } from 'next';
import { PageBanner } from '@/components/page-banner';
import { Text } from '@/components/text';
import { boardMembers, site } from '@/lib/site';
import styles from './contact.module.css';

export const metadata: Metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <>
      <PageBanner title="Contact" />

      <section className={styles.org} aria-label="Chapter contact">
        <Text as="h2">Email Us</Text>
        <a className={styles.orgEmail} href={`mailto:${site.contactEmail}`}>
          <Text>{site.contactEmail}</Text>
        </a>
        <a className={styles.instagram} href="https://www.instagram.com/columbiaforpancan/">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          <span><span className="sr-only">Instagram </span>@columbiaforpancan</span>
        </a>
      </section>

      <section className={styles.board} aria-label="Board members">
        <Text as="h2" className={styles.sectionTitle}>Board Members</Text>
        <ul className={styles.grid}>
          {boardMembers.map(({ name, role, email, portrait }) => (
            <li key={portrait} className={styles.card}>
              <Text as="h3">{name}</Text>
              <Text as="p">{role}</Text>
              <a href={`mailto:${email}`}>
                <Text>{email}</Text>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
