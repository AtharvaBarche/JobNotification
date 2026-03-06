import { TopBar } from './TopBar';
import { ContextHeader } from './ContextHeader';
import { ProofFooter } from './ProofFooter';
import styles from './Layout.module.css';

export function Layout({
  step = 1,
  totalSteps = 3,
  status = 'In Progress',
  headline,
  subtext,
  primaryContent,
  secondaryContent,
  proofItems,
}) {
  return (
    <div className={styles.layout}>
      <TopBar step={step} totalSteps={totalSteps} status={status} />
      {headline && <ContextHeader headline={headline} subtext={subtext} />}
      <div className={styles.main}>
        {primaryContent && <div className={styles.primary}>{primaryContent}</div>}
        {secondaryContent && <div className={styles.secondary}>{secondaryContent}</div>}
      </div>
      <ProofFooter items={proofItems} />
    </div>
  );
}
