import { useState } from 'react';
import { Card, Input, Button, EmptyState } from '../design-system/components';
import { ManageLayout } from '../components/ManageLayout';
import styles from './PostJobs.module.css';

export function PostJobs() {
  const [activeTab, setActiveTab] = useState('all');
  const [drafts] = useState([]);
  const [form, setForm] = useState({ title: '', company: '', location: '' });
  const updateForm = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const sidebar = (
    <div className={styles.sidebar}>
      <h2 className={styles.sidebarTitle}>Post a job</h2>
      <p className={styles.sidebarNote}>
        Create a new job listing. Your posting will be visible to candidates matching your criteria.
      </p>
    </div>
  );

  const tabs = (
    <div className={styles.tabList}>
      <button
        type="button"
        className={`${styles.tab} ${activeTab === 'all' ? styles.tabActive : ''}`}
        onClick={() => setActiveTab('all')}
      >
        All Jobs
      </button>
      <button
        type="button"
        className={`${styles.tab} ${activeTab === 'drafts' ? styles.tabActive : ''}`}
        onClick={() => setActiveTab('drafts')}
      >
        Drafts {drafts.length}
      </button>
    </div>
  );

  const content =
    activeTab === 'drafts' ? (
      <EmptyState message="No drafts. Create a new job to get started." />
    ) : (
      <div className={styles.postForm}>
        <Card className={styles.card}>
          <h3 className={styles.formTitle}>New job posting</h3>
          <Input
            label="Job title"
            placeholder="e.g. Senior Frontend Developer"
            value={form.title}
            onChange={(e) => updateForm('title', e.target.value)}
          />
          <Input
            label="Company name"
            placeholder="Your company"
            value={form.company}
            onChange={(e) => updateForm('company', e.target.value)}
          />
          <Input
            label="Location"
            placeholder="e.g. Bangalore, Remote"
            value={form.location}
            onChange={(e) => updateForm('location', e.target.value)}
          />
          <div className={styles.formRow}>
            <label className={styles.label}>Job type</label>
            <select className={styles.select}>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
            </select>
          </div>
          <div className={styles.formActions}>
            <Button variant="secondary">Save as draft</Button>
            <Button variant="primary">Publish job</Button>
          </div>
        </Card>
        <p className={styles.demoNote}>
          Demo: This is a placeholder form. Connect to your job-posting API to publish real listings.
        </p>
      </div>
    );

  return (
    <ManageLayout
      title="Post Jobs"
      primaryActionLabel="Find Jobs"
      primaryActionHref="/dashboard"
      showSettingsIcon={true}
      sidebar={sidebar}
      tabs={tabs}
    >
      {content}
    </ManageLayout>
  );
}
