import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, Button } from '../design-system/components';
import { allTestsPassed } from '../lib/testChecklist';
import styles from './Ship.module.css';

export function Ship() {
  const [locked, setLocked] = useState(true);

  useEffect(() => {
    setLocked(!allTestsPassed());
  }, []);

  return (
    <div className={styles.page}>
      <h1 className={styles.headline}>Ship</h1>
      <p className={styles.subtext}>
        Complete all tests on the Test Checklist to unlock shipping.
      </p>

      {locked ? (
        <Card className={styles.card}>
          <p className={styles.lockedMessage}>Complete all tests before shipping.</p>
          <Link to="/jt/07-test" className={styles.link}>
            <Button variant="primary">Go to Test Checklist</Button>
          </Link>
        </Card>
      ) : (
        <Card className={styles.card}>
          <p className={styles.unlockedMessage}>All tests passed. You are ready to ship.</p>
        </Card>
      )}
    </div>
  );
}
