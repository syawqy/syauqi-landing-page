import { useState } from 'react';
import { DemoTag } from './DashboardMock';
import { trackEvent } from '../../lib/analytics';

type SlotState = 'available' | 'full' | 'selected';
interface Slot { time: string; doctor: string; service: string; state: SlotState }

const DAYS = [
  { d: 'Mon', n: 18 }, { d: 'Tue', n: 19 }, { d: 'Wed', n: 20 },
  { d: 'Thu', n: 21 }, { d: 'Fri', n: 22 }, { d: 'Sat', n: 23 },
];

const INITIAL: Record<string, Slot[]> = {
  General: [
    { time: '09.00', doctor: 'Dr. Andini', service: 'General', state: 'available' },
    { time: '10.00', doctor: 'Dr. Andini', service: 'General', state: 'full' },
    { time: '13.00', doctor: 'Dr. Raka', service: 'Dental', state: 'available' },
  ],
  Dental: [
    { time: '10.00', doctor: 'Dr. Raka', service: 'Dental', state: 'available' },
    { time: '11.00', doctor: 'Dr. Raka', service: 'Dental', state: 'full' },
    { time: '14.00', doctor: 'Dr. Salsa', service: 'Dental', state: 'available' },
  ],
};

export default function BookingMock() {
  const [svc, setSvc] = useState<'General' | 'Dental'>('General');
  const [slots, setSlots] = useState<Slot[]>(INITIAL.General);

  const switchSvc = (s: 'General' | 'Dental') => {
    setSvc(s);
    setSlots(INITIAL[s].map(x => ({ ...x })));
  };

  const pick = (time: string) => {
    setSlots(ss => ss.map(x =>
      x.time === time && x.state === 'available' ? { ...x, state: 'selected' }
        : x.state === 'selected' ? { ...x, state: 'available' } : x
    ));
    if (slots.find(x => x.time === time)?.state === 'available') {
      trackEvent('demo_interaction', { mock: 'booking', action: 'book-slot', value: time });
    }
  };

  const left = slots.filter(s => s.state === 'available').length;

  return (
    <div className="ui" style={{ position: 'relative' }}>
      <div className="ui-topbar">
        <div className="ui-brand"><span className="ui-logo" />Klinik Sehat · Doctor Schedule</div>
        <span className="pill-green" data-testid="slot-left">{left} slots left today</span>
      </div>
      <div style={{ display: 'flex', gap: 6, padding: '10px 12px 0' }}>
        {(['General', 'Dental'] as const).map(s => (
          <button
            key={s}
            onClick={() => switchSvc(s)}
            className={'pill-' + (s === svc ? 'green' : 'blue')}
            style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit', opacity: s === svc ? 1 : .75 }}
          >{s} Clinic</button>
        ))}
      </div>
      <div style={{ padding: 12, display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 7, marginBottom: 10 }}>
        {DAYS.map((day, i) => (
          <div key={day.d} style={{
            textAlign: 'center', padding: '7px 2px', borderRadius: 9,
            border: i === 2 ? '1px solid rgba(52,211,153,.5)' : '1px solid var(--border)',
            background: i === 2 ? 'var(--accent-dim)' : undefined,
            color: i === 2 ? undefined : 'var(--muted2)',
          }}>
            <b style={{ display: 'block', fontSize: 10, color: i === 2 ? 'var(--accent)' : 'var(--muted)' }}>{day.d}</b>
            <span style={{ fontSize: 12, fontWeight: 800 }}>{day.n}</span>
          </div>
        ))}
      </div>
      <div style={{ padding: '0 12px 12px', display: 'flex', flexDirection: 'column', gap: 7 }}>
        {slots.map(s => (
          <button
            key={s.time}
            onClick={() => pick(s.time)}
            disabled={s.state === 'full'}
            style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              background: '#161c25', borderRadius: 9, padding: '8px 11px',
              border: s.state === 'selected' ? '1px solid rgba(52,211,153,.45)'
                : s.state === 'full' ? '1px solid var(--border)' : '1px solid var(--border)',
              cursor: s.state === 'full' ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit', color: 'inherit', opacity: s.state === 'full' ? .6 : 1,
            }}
          >
            <span style={{ fontSize: 10 }}><b>{s.time} · {s.doctor}</b> · {s.service}</span>
            <span className={
              s.state === 'selected' ? 'pill-green'
                : s.state === 'full' ? 'pill-red' : 'pill-blue'
            }>
              {s.state === 'selected' ? 'Booked ✓' : s.state === 'full' ? 'Full' : 'Book'}
            </span>
          </button>
        ))}
      </div>
      <DemoTag />
    </div>
  );
}
