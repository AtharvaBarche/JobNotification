import { useState, useEffect } from 'react';
import { Card, Button } from '../design-system/components';
import { getTestStatus, setTestStatus, resetTestStatus, allTestsPassed, TEST_ITEMS } from '../lib/testChecklist';
import styles from './TestChecklist.module.css';

export function TestChecklist() {
  const [status, setStatus] = useState(getTestStatus);

  useEffect(() => {
    setStatus(getTestStatus());
  }, []);

  const passed = Object.values(status).filter(Boolean).length;
  const total = TEST_ITEMS.length;
  const allPassed = allTestsPassed();

  const handleToggle = (id, checked) => {
    setTestStatus(id, checked);
    setStatus(getTestStatus());
  };

  const handleReset = () => {
    resetTestStatus();
    setStatus(getTestStatus());
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.headline}>Test Checklist</h1>
      <p className={styles.subtext}>
        Verify all behaviors before shipping. All 10 must be checked to unlock Ship.
      </p>

      <div className={styles.summary}>
        <span className={styles.summaryText}>Tests Passed: {passed} / {total}</span>
        {!allPassed && (
          <p className={styles.warning}>Resolve all issues before shipping.</p>
        )}
      </div>

      <Card className={styles.card}>
        <ul className={styles.list}>
          {TEST_ITEMS.map((item) => (
            <li key={item.id} className={styles.item}>
              <label className={styles.label}>
                <input
                  type="checkbox"
                  checked={!!status[item.id]}
                  onChange={(e) => handleToggle(item.id, e.target.checked)}
                  className={styles.checkbox}
                />
                <span>{item.label}</span>
              </label>
              {item.tooltip && (
                <span className={styles.tooltip} title={item.tooltip}>
                  How to test
                </span>
              )}
            </li>
          ))}
        </ul>
      </Card>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={handleReset}>
          Reset Test Status
        </Button>
      </div>
    </div>
  );
}
