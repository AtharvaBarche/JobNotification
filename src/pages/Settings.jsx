import { useState, useEffect } from 'react';
import { Card, Input, Button } from '../design-system/components';
import { loadPreferences, savePreferences } from '../lib/preferences';
import { ManageLayout } from '../components/ManageLayout';
import styles from './Settings.module.css';

const LOCATIONS = ['Bangalore', 'Chennai', 'Hyderabad', 'Mumbai', 'Pune', 'Noida', 'Gurgaon', 'Kolkata'];
const MODES = ['Remote', 'Hybrid', 'Onsite'];
const EXPERIENCE_LEVELS = ['Fresher', '0-1', '1-3', '3-5'];

export function Settings() {
  const [prefs, setPrefs] = useState(loadPreferences);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setPrefs(loadPreferences());
  }, []);

  const handleSave = () => {
    savePreferences(prefs);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const update = (key, value) => setPrefs((p) => ({ ...p, [key]: value }));

  const toggleLocation = (loc) => {
    const list = Array.isArray(prefs.preferredLocations) ? [...prefs.preferredLocations] : [];
    const idx = list.indexOf(loc);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(loc);
    update('preferredLocations', list);
  };

  const toggleMode = (mode) => {
    const list = Array.isArray(prefs.preferredMode) ? [...prefs.preferredMode] : [];
    const idx = list.indexOf(mode);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(mode);
    update('preferredMode', list);
  };

  const sidebar = (
    <div className={styles.sidebar}>
      <h2 className={styles.sidebarTitle}>Preferences</h2>
      <p className={styles.sidebarNote}>
        Set your preferences to activate intelligent matching. Your choices are saved locally.
      </p>
    </div>
  );

  return (
    <ManageLayout
      title="Settings"
      primaryActionLabel="Post Jobs"
      primaryActionHref="/post-jobs"
      sidebar={sidebar}
    >
      <div className={styles.formSection}>
        <Card className={styles.card}>
          <Input
            label="Role keywords (comma-separated)"
            value={prefs.roleKeywords || ''}
            onChange={(e) => update('roleKeywords', e.target.value)}
            placeholder="e.g. React, Java, Python"
          />
        </Card>

        <Card className={styles.card}>
          <span className={styles.label}>Preferred locations</span>
          <div className={styles.chips}>
            {LOCATIONS.map((loc) => (
              <button
                key={loc}
                type="button"
                className={`${styles.chip} ${(prefs.preferredLocations || []).includes(loc) ? styles.chipActive : ''}`}
                onClick={() => toggleLocation(loc)}
              >
                {loc}
              </button>
            ))}
          </div>
        </Card>

        <Card className={styles.card}>
          <span className={styles.label}>Preferred mode</span>
          <div className={styles.chips}>
            {MODES.map((mode) => (
              <label key={mode} className={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={(prefs.preferredMode || []).includes(mode)}
                  onChange={() => toggleMode(mode)}
                />
                <span>{mode}</span>
              </label>
            ))}
          </div>
        </Card>

        <Card className={styles.card}>
          <label className={styles.label}>Experience level</label>
          <select
            className={styles.select}
            value={prefs.experienceLevel || ''}
            onChange={(e) => update('experienceLevel', e.target.value)}
          >
            <option value="">Select</option>
            {EXPERIENCE_LEVELS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </Card>

        <Card className={styles.card}>
          <Input
            label="Skills (comma-separated)"
            value={prefs.skills || ''}
            onChange={(e) => update('skills', e.target.value)}
            placeholder="e.g. React, Node.js, SQL"
          />
        </Card>

        <Card className={styles.card}>
          <label className={styles.label}>
            Minimum match score: {prefs.minMatchScore ?? 40}
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={prefs.minMatchScore ?? 40}
            onChange={(e) => update('minMatchScore', Number(e.target.value))}
            className={styles.slider}
          />
        </Card>

        <div className={styles.actions}>
          <Button variant="primary" onClick={handleSave}>
            {saved ? 'Saved' : 'Save preferences'}
          </Button>
        </div>
      </div>
    </ManageLayout>
  );
}
