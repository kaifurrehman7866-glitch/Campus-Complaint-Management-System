export default function StatCard({ icon: Icon, label, value, tone = 'blue', index = 0 }) {
  return (
    <article className="stat-card" style={{ '--stagger-index': index }}>
      <div className={`stat-icon ${tone}`}><Icon aria-hidden="true" /></div>
      <div className="stat-copy">
        <span>{label}</span>
        <strong>{value ?? 0}</strong>
      </div>
    </article>
  );
}
