export default function SeverityBadge({ severity }) {
  const styles = {
    Low: 'severity-low',
    Medium: 'severity-medium',
    High: 'severity-high',
  };

  const icons = {
    Low: '✅',
    Medium: '⚠️',
    High: '🔴',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold ${styles[severity] || 'bg-gray-500/20 text-gray-400'}`}>
      <span>{icons[severity] || '❓'}</span>
      {severity}
    </span>
  );
}
