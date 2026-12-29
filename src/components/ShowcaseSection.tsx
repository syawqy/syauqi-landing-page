import { Link } from 'react-router-dom';
import { Suspense } from 'react';
import Reveal from './Reveal';
import BrowserFrame from './BrowserFrame';
import { CheckIcon } from './Icon';
import { showcases } from '../data/showcases';
import { MOCK_MAP } from './MockUI';

function ShowcaseCard({ s, flip }: { s: (typeof showcases)[number]; flip: boolean }) {
  const Mock = MOCK_MAP[s.slug];
  return (
    <Reveal>
      <div className={'show-row' + (flip ? ' flip' : '')}>
        {!flip && (
          <div className="show-copy">
            <Copy s={s} />
          </div>
        )}
        <BrowserFrame url={s.url}><Suspense fallback={<div style={{ height: 400 }} />}><Mock /></Suspense></BrowserFrame>
        {flip && (
          <div className="show-copy">
            <Copy s={s} />
          </div>
        )}
      </div>
    </Reveal>
  );
}

function Copy({ s }: { s: (typeof showcases)[number] }) {
  return (
    <>
      <span className="num">{s.num} · {s.category}</span>
      <h3>{s.headline}</h3>
      <p>{s.desc}</p>
      <ul className="feat-list">
        {s.features.map(f => (
          <li key={f}><CheckIcon />{f}</li>
        ))}
      </ul>
      <div className="show-tags">
        {s.tags.map(t => <span key={t} className="tag">{t}</span>)}
        <Link to={`/demo/${s.slug}`} className="tag" style={{ color: 'var(--accent)', borderColor: 'rgba(52,211,153,.4)', fontWeight: 700 }}>
          Open interactive demo →
        </Link>
      </div>
    </>
  );
}

export default function ShowcaseSection() {
  return (
    <section className="sec" id="karya">
      <div className="container">
        <Reveal>
          <div className="sec-head center">
            <span className="eyebrow">Our Work</span>
            <h2 className="title">Skip the guesswork. <span className="dim">See the interface.</span></h2>
            <p>The interfaces below are dummy examples showing the kinds of applications I can build for your business. The design patterns are real and already proven in the field.</p>
          </div>
        </Reveal>
        {showcases.map((s, i) => (
          <ShowcaseCard key={s.slug} s={s} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
