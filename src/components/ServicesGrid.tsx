import Reveal from './Reveal';
import Icon from './Icon';
import { services } from '../data/services';

export default function ServicesGrid({ extended = false }: { extended?: boolean }) {
  return (
    <>
      <Reveal>
        <div className="sec-head">
          <span className="eyebrow">Services</span>
          <h2 className="title">
            {extended
              ? 'Six services, one point of accountability.'
              : 'One person for all your business digital needs.'}
          </h2>
          <p>
            {extended
              ? 'Every service has a clear scope, a transparent timeline, and one person accountable for the results: me.'
              : 'From strategy consultation to a running application, I handle everything myself. You do not need to juggle multiple vendors.'}
          </p>
        </div>
      </Reveal>
      <div className="svc-grid">
        {services.map(s => (
          <Reveal key={s.title}>
            <div className="svc">
              <div className="ic"><Icon name={s.icon} /></div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
