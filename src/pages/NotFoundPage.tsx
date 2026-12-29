import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Page not found · Syauqi Fuadi');
  return (
    <section className="sec" style={{ paddingTop: 180, textAlign: 'center' }}>
      <div className="container">
        <div style={{ fontSize: 54, marginBottom: 10 }}>🧭</div>
        <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 800, letterSpacing: '-.03em' }}>
          Page not found.
        </h1>
        <p style={{ color: 'var(--muted)', marginTop: 12 }}>
          The address you opened does not exist or has been moved.
        </p>
        <div className="cta-row">
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/demo/dashboard" className="btn btn-ghost">View Interactive Demo</Link>
        </div>
      </div>
    </section>
  );
}
