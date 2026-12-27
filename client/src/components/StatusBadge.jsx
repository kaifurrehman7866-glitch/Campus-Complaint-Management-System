export default function StatusBadge({ status }) {
  return (
    <span className={`status status-${status.toLowerCase().replaceAll(' ', '-')}`}>
      <span aria-hidden="true" />
      {status}
    </span>
  );
}
