import Reveal from '../components/Reveal';
import TechStrip from '../components/TechStrip';
import CtaContact from '../components/CtaContact';
import { CheckIcon } from '../components/Icon';
import { whyPoints } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';

const facts = [
  { k: 'Focus', v: 'IT consulting & web development for small businesses through enterprises' },
  { k: 'Experience', v: '5+ years building internal systems, POS, HRIS, e-commerce, and company profile websites' },
  { k: 'How I work', v: 'One point of contact: consultation, design, development, training, and maintenance' },
  { k: 'Communication', v: 'Plain language, regular progress reports, replies within 24 hours on working days' },
];

export default function AboutPage() {
  usePageTitle('About · Syauqi Fuadi');
  return (
    <>
      <section className="sec" style={{ paddingTop: 140 }}>
        <div className="container">
          <Reveal>
            <div className="sec-head center" style={{ maxWidth: 720 }}>
              <span className="eyebrow">About Me</span>
              <h2 className="title">Hi, I am <span className="grad">Syauqi Fuadi</span>.</h2>
              <p>IT consultant &amp; web developer. I help businesses work faster, sell more, and make data-driven decisions through web applications designed specifically for their needs.</p>
            </div>
          </Reveal>

          <Reveal>
            <div className="steps" style={{ gridTemplateColumns: 'repeat(2,1fr)', marginTop: 12 }}>
              {facts.map(f => (
                <div key={f.k} className="step">
                  <span className="n" style={{ width: 'auto', padding: '0 10px', fontSize: 12 }}>{f.k}</span>
                  <p style={{ marginTop: 10 }}>{f.v}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="show-row" style={{ marginTop: 72 }}>
              <div className="show-copy">
                <span className="eyebrow">How I Work</span>
                <h3 style={{ fontSize: 'clamp(1.35rem,2.4vw,1.8rem)', fontWeight: 800, letterSpacing: '-.025em', lineHeight: 1.2 }}>
                  A long-term partner,<br />not just a vendor.
                </h3>
                <ul className="feat-list">
                  {whyPoints.map(w => (
                    <li key={w.bold}><CheckIcon /><span><b>{w.bold}</b>{w.rest}</span></li>
                  ))}
                </ul>
              </div>
              <TechStrip />
            </div>
          </Reveal>
        </div>
      </section>
      <CtaContact />
    </>
  );
}
