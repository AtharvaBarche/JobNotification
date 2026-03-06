import { Layout } from './design-system/layout';
import {
  Card,
  Button,
  CopyableBlock,
  ErrorState,
  EmptyState,
} from './design-system/components';

const proofItems = [
  { id: 'ui', label: 'UI Built', checked: true },
  { id: 'logic', label: 'Logic Working', checked: false },
  { id: 'test', label: 'Test Passed', checked: false },
  { id: 'deployed', label: 'Deployed', checked: false },
];

const samplePrompt = `Describe the role you're hiring for in one or two sentences.
Include seniority and key responsibilities.`;

export function DemoPage() {
  const primaryContent = (
    <>
      <Card style={{ marginBottom: 'var(--space-3)' }}>
        <h3 style={{ marginBottom: 'var(--space-2)' }}>Overview</h3>
        <p className="max-width-text" style={{ margin: 0 }}>
          This is the primary workspace. Use it for the main content of each step.
          Cards keep the layout clean and predictable.
        </p>
      </Card>
      <Card style={{ marginBottom: 'var(--space-3)' }}>
        <h3 style={{ marginBottom: 'var(--space-2)' }}>Error state example</h3>
        <ErrorState
          title="Connection timed out"
          message="The request took too long. Check your network and try again. If the problem continues, the service may be temporarily unavailable."
          action={<Button variant="primary">Try again</Button>}
        />
      </Card>
      <Card>
        <h3 style={{ marginBottom: 'var(--space-2)' }}>Empty state example</h3>
        <EmptyState
          message="No items yet. Add your first item to get started."
          action={<Button variant="primary">Add item</Button>}
        />
      </Card>
    </>
  );

  const secondaryContent = (
    <>
      <Card style={{ marginBottom: 'var(--space-3)' }}>
        <h3 style={{ marginBottom: 'var(--space-2)', fontSize: 'var(--font-size-h3)' }}>
          Step explanation
        </h3>
        <p style={{ margin: 0, fontSize: 'var(--font-size-base)', lineHeight: 'var(--line-height)' }}>
          The secondary panel holds step-specific guidance and tools. Keep copy
          clear and concise.
        </p>
      </Card>
      <Card style={{ marginBottom: 'var(--space-3)' }}>
        <p style={{ margin: '0 0 var(--space-2)', fontWeight: 600 }}>Copyable prompt</p>
        <CopyableBlock text={samplePrompt} label="Copy prompt" />
      </Card>
      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
        <Button variant="primary">Continue</Button>
        <Button variant="secondary">Back</Button>
      </div>
    </>
  );

  return (
    <Layout
      step={1}
      totalSteps={3}
      status="In Progress"
      headline="Design system demo"
      subtext="This page shows the layout structure and base components. No product features."
      primaryContent={primaryContent}
      secondaryContent={secondaryContent}
      proofItems={proofItems}
    />
  );
}
