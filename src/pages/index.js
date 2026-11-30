
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';
import Admonition from '@theme/Admonition';
 
const PAPER_URL = '/paper/iv-trash';
 
const takeaways = [
  'Isla Vista is nearly as dense as New York City, and constant student turnover means many residents are new to its waste system.',
  'In our survey of 44 UCSB students, 68% said IV has too few public trash bins, and 86% see the most littering during parties.',
  'We recommend compaction outreach, pop-up waste stations timed to real party and move-out peaks, and data-driven placement of new public bins.',
];
 
export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <main className={styles.page}>
        <Link to={PAPER_URL} className={styles.titleLink}>
          <h1 className={styles.title}>
            Keep IV Clean: Reducing litter in one of the densest towns in the U.S.
          </h1>
        </Link>
 
        <div className="byline">
          <span><strong>Justin Welch</strong><br/>UC Santa Barbara</span>
          <span><strong>David Bazan</strong><br/>UC Santa Barbara</span>
          <span><strong>Chenwei Zhang</strong><br/>UC Santa Barbara</span>
          <span><strong>Grace Park</strong><br/>UC Santa Barbara</span>
          <span><strong>Erica Lyu</strong><br/>UC Santa Barbara</span>
        </div><br />
        <Admonition type="note" title="Key Takeaways">
          <ul>
            {takeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Admonition>
 
        <Link to={PAPER_URL} className={styles.readMore}>
          Read the full working paper →
        </Link>
      </main>
    </Layout>
  );
}
