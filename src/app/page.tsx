import Image from 'next/image';
import { Text } from '@/components/text';
import { ChapterStory, HomeBanner } from '@/components/home-banner';
import { boardMembers } from '@/lib/site';
import styles from './home.module.css';

export default function Home() {
  return (
    <>
      <HomeBanner />
      <ChapterStory />
      <section className={styles.about} aria-label="About PanCAN">
        <Text as="h2">What is PanCAN?</Text>
        <Text as="p">
          {'PanCAN, short for the **Pancreatic Cancer Action Network**, is a national nonprofit organization dedicated to fighting pancreatic cancer through research, education, patient support, and advocacy.'}
        </Text>
        <Text as="p">
          {'Pancreatic cancer is one of the deadliest forms of cancer, with a five-year survival rate of just 13%. Many patients are diagnosed at later stages, when treatment options are more limited. PanCAN works to change this by funding research into earlier detection and better treatments, providing free resources to patients and their families, and advocating for increased government funding.'}
        </Text>
        <Text as="p">
          {"**At Columbia, we want to be part of that effort.** Through fundraising, awareness campaigns, and campus events, our chapter hopes to bring more attention to a disease that doesn't get nearly enough of it. Whether you've personally been affected by pancreatic cancer or simply want to support a meaningful cause, we welcome you to get involved."}
        </Text>
        <Text as="p">
          {'**Learn more about the national organization at [pancan.org](https://pancan.org/).**'}
        </Text>
      </section>
      <section className={styles.board} id="meet-the-board" aria-label="Meet the Board">
        <div className={styles.boardInner}>
          <Text as="h2">Meet the Board</Text>
          <ul className={styles.boardGrid}>
            {boardMembers.map(({ name, role, portrait }) => (
              <li key={portrait}>
                <figure>
                  <Image src={`/images/board/${portrait}.webp`} width={640} height={640} alt="" />
                  <figcaption>
                    <Text as="h3">{name}</Text>
                    <Text as="p">{role}</Text>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
