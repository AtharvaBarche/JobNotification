import { useState } from 'react';
import { Button } from '../Button/Button.jsx';
import styles from './CopyableBlock.module.css';

export function CopyableBlock({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <pre className={styles.block}>{text}</pre>
      <Button variant="secondary" onClick={handleCopy} type="button">
        {copied ? 'Copied' : label}
      </Button>
    </div>
  );
}
