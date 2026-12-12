import './Loader.css';

export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="ss-loader" role="status" aria-live="polite">
      <span className="ss-loader__spinner" aria-hidden="true" />
      <span className="ss-loader__label">{label}</span>
    </div>
  );
}
