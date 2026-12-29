import { Link } from 'react-router-dom';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <Reveal>
          <div className="badge"><span className="pulse" /> Accepting new projects · limited slots this month</div>
        </Reveal>
        <Reveal>
          <h1>Take your business <span className="grad">further</span> with the right technology.</h1>
        </Reveal>
        <Reveal>
          <p className="sub">I am Syauqi Fuadi, an IT consultant &amp; web developer helping small businesses and companies work faster, sell more, and make data-driven decisions with web applications designed specifically for their needs.</p>
        </Reveal>
        <Reveal className="cta-row">
          <a href="#kontak" className="btn btn-primary">Free Consultation
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <Link to="/demo/dashboard" className="btn btn-ghost">Explore Sample Apps</Link>
        </Reveal>
      </div>
    </section>
  );
}
