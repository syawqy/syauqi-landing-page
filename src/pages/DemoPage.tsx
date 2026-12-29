import { Link, useParams, Navigate } from 'react-router-dom';
import { Suspense } from 'react';
import BrowserFrame from '../components/BrowserFrame';
import Reveal from '../components/Reveal';
import { CheckIcon } from '../components/Icon';
import { MOCK_MAP, isMockSlug } from '../components/MockUI';
import { showcases } from '../data/showcases';
import { usePageTitle } from '../hooks/usePageTitle';
import { WA_LINK } from '../data/site';
import { useEffect } from 'react';
import { trackEvent } from '../lib/analytics';

export default function DemoPage() {
  const { slug = '' } = useParams();

  const valid = isMockSlug(slug);
  useEffect(() => {
    if (valid) trackEvent('view_demo', { slug });
  }, [valid, slug]);

  if (!valid) return <Navigate to="/404" replace />;

  const meta = showcases.find(s => s.slug === slug)!;
  const Mock = MOCK_MAP[slug];
  const others = showcases.filter(s => s.slug !== slug);

  const titles: Record<string, string> = {
    dashboard: 'Analytics Dashboard Demo',
    pos: 'POS Application Demo',
    ecommerce: 'Online Store Demo',
    booking: 'Booking System Demo',
    hris: 'HRIS Demo',
    profile: 'Company Profile Website Demo',
  };
  usePageTitle(`${titles[slug]} · Syauqi Fuadi`);

  return (
    <section className="sec" style={{ paddingTop: 120 }}>
      <div className="container">
        <Reveal>
          <div className="sec-head center" style={{ maxWidth: 720 }}>
            <span className="eyebrow">Interactive Demo · Dummy Data</span>
            <h2 className="title">{meta.headline}</h2>
            <p>{meta.desc}</p>
          </div>
        </Reveal>

        <Reveal>
          <div style={{ maxWidth: 620, margin: '0 auto' }}>
            <BrowserFrame url={meta.url}><Suspense fallback={<div style={{ height: 400 }} />}><Mock /></Suspense></BrowserFrame>
            <p style={{ textAlign: 'center', color: 'var(--muted2)', fontSize: 13, marginTop: 14 }}>
              Try it out: click products, filter data, approve requests. Every interaction runs live in the front-end, no server needed.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="show-row" style={{ marginTop: 64 }}>
            <div className="show-copy">
              <span className="num">{meta.num} · {meta.category}</span>
              <h3>Features shown in this demo:</h3>
              <ul className="feat-list">
                {meta.features.map(f => <li key={f}><CheckIcon />{f}</li>)}
              </ul>
              <div className="show-tags">
                {meta.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
            <div className="cta-box" style={{ padding: 'clamp(28px,4vw,44px)' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, letterSpacing: '-.02em' }}>Need an app like this?</h3>
              <p style={{ color: 'var(--muted)', fontSize: '.95rem', marginTop: 10 }}>
                This demo uses dummy data. The real version is built specifically around your business processes.
              </p>
              <div className="cta-row" style={{ marginTop: 22 }}>
                <a href={WA_LINK} className="btn btn-primary">Free Consultation</a>
                <Link to="/" className="btn btn-ghost">Back to Home</Link>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div style={{ marginTop: 72 }}>
            <span className="eyebrow">Explore other demos</span>
            <div className="chips" style={{ justifyContent: 'flex-start', marginTop: 18 }}>
              {others.map(o => (
                <Link key={o.slug} to={`/demo/${o.slug}`} className="chip" style={{ transition: '.2s' }}>{o.category.split(' / ')[0]}</Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
