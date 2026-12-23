import type { Metadata } from 'next';
import InquiryForm from '@/components/InquiryForm';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact RTC | RTC Knowledge Services',
  description: 'Connect with RTC Knowledge Services about knowledge process outsourcing, transaction processing and proposed AI solutions.',
};

export default function Contact() {
  return (
    <main className={styles.contactPage}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className="eyebrow">Contact RTC</p>
          <h1>Let’s start a business conversation.</h1>
          <p className={styles.lead}>
            Interested in knowledge services, transaction processing or AI-led workflows?
            Tell us about your requirements and RTC can review your inquiry.
          </p>
          <div className={styles.infoPanel}>
            <span className={styles.infoLabel}>Business inquiries</span>
            <p>Use the secure inquiry form to share an overview of your project or service requirement.</p>
          </div>
          <p className={styles.verificationNote}>
            Official email, phone number and registered office address will be published after verification.
            AI capabilities described on this site may be planned or conceptual.
          </p>
        </div>
        <div className={styles.formArea}>
          <InquiryForm />
        </div>
      </div>
    </main>
  );
}
