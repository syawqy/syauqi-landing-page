import Reveal from './Reveal';
import { steps } from '../data/content';

export default function ProcessSteps() {
  return (
    <section className="sec" id="proses">
      <div className="container">
        <Reveal>
          <div className="sec-head center">
            <span className="eyebrow">How It Works</span>
            <h2 className="title">A transparent process. <span className="dim">No confusing technical jargon.</span></h2>
            <p>You always know what stage your project is in and when it will be finished, with regular progress reports in plain language.</p>
          </div>
        </Reveal>
        <div className="steps">
          {steps.map(st => (
            <Reveal key={st.n}>
              <div className="step">
                <span className="n">{st.n}</span>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 700, letterSpacing: '-.01em' }}>{st.title}</h3>
                <p>{st.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
