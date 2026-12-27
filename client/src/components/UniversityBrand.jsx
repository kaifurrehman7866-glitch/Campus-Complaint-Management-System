export default function UniversityBrand({ compact = false, inverse = false }) {
  return (
    <div className={`university-brand${compact ? ' compact' : ''}${inverse ? ' inverse' : ''}`}>
      <img src="/comsats-logo.png" alt="COMSATS University Islamabad logo" />
      <div className="university-brand-copy">
        <strong>COMSATS</strong>
        <span>UNIVERSITY ISLAMABAD</span>
        {!compact && <small>Sahiwal Campus</small>}
      </div>
    </div>
  );
}
