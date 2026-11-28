import type { Metadata } from 'next';
import { PageBanner } from '@/components/page-banner';
import { Text } from '@/components/text';
import { boardMembers, site } from '@/lib/site';
import styles from './contact.module.css';

export const metadata: Metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <>
      <PageBanner title="Contact" photo="/images/columbia-pancan-community.jpg" width={1200} height={1600} position="50% 36%" />

      <section className={styles.org} aria-label="Email us">
        <Text as="h2">Email Us</Text>
        <a className={styles.orgEmail} href={`mailto:${site.contactEmail}`}>
          <Text>{site.contactEmail}</Text>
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
