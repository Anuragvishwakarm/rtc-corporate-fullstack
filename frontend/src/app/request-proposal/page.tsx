import type { Metadata } from 'next';
import Link from 'next/link';
import RFPForm from '@/components/RFPForm';
import styles from './rfp.module.css';

export const metadata: Metadata = {
  title: 'Request a Proposal | RTC Knowledge Services',
  description: 'Describe a proposed business process or knowledge services project for RTC to review.',
};

export default function RequestProposal() {
  return <main className={styles.page}><div className={styles.grid}>
    <section className={styles.intro}>
      <p className="eyebrow">Business partnerships</p>
      <h1>Tell us about your next project.</h1>
      <p>Share the scope of your knowledge process, transaction workflow or planned AI initiative. Our team can review your requirements and decide on the next steps.</p>
      <div className={styles.note}><strong>What happens next?</strong><p>We record the inquiry for review. Submission is not a service agreement or a guarantee of availability.</p></div>
      <p className={styles.small}>Avoid sharing credentials, financial records, personal identifiers or confidential customer data. See our <Link href="/privacy">draft privacy notice</Link>.</p>
    </section>
    <RFPForm />
  </div></main>;
}
