import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from './icons';
import { todayKey } from './utils';
import './Pickers.css';

const pad = (n) => String(n).padStart(2, '0');
const fmt = (k, o) => new Date(k + 'T00:00:00').toLocaleDateString('en-IN', o);
const WEEK = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function Calendar({ value, clearable, onApply, onClose }) {
  const start = value || todayKey();
  const today = todayKey();
  const [draft, setDraft] = useState(value);
  const [y, setY] = useState(+start.slice(0, 4));
  const [m, setM] = useState(+start.slice(5, 7) - 1);
  const [yearView, setYearView] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const lead = new Date(y, m, 1).getDay();
  const count = new Date(y, m + 1, 0).getDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  const go = (d) => { const n = new Date(y, m + d, 1); setY(n.getFullYear()); setM(n.getMonth()); };
  const thisYear = new Date().getFullYear();
  const years = Array.from({ length: 14 }, (_, i) => thisYear + 1 - i);

  return (
    <div className="dp-overlay" onClick={onClose}>
      <div className="dp" role="dialog" aria-modal="true" aria-label="Choose date" onClick={(e) => e.stopPropagation()}>
        <div className="dp-head">
          <span>Select date</span>
          <b>{draft ? fmt(draft, { weekday: 'short', day: 'numeric', month: 'short' }) : 'No date'}</b>
        </div>

        <div className="dp-nav">
          <button type="button" className="dp-month" onClick={() => setYearView(!yearView)} aria-expanded={yearView}>
            {new Date(y, m, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            <Icon name="chevronDown" size={18} />
          </button>
          {!yearView && (
            <div>
              <button type="button" className="dp-icon" onClick={() => go(-1)} aria-label="Previous month"><Icon name="chevronLeft" size={20} /></button>
              <button type="button" className="dp-icon" onClick={() => go(1)} aria-label="Next month"><Icon name="chevronRight" size={20} /></button>
            </div>
          )}
        </div>

        {yearView ? (
          <div className="dp-years">
            {years.map((yr) => (
              <button type="button" key={yr} className={yr === y ? 'on' : ''} onClick={() => { setY(yr); setYearView(false); }}>{yr}</button>
            ))}
          </div>
        ) : (
          <div className="dp-grid">
            {WEEK.map((w, i) => <span key={i} className="dp-wd">{w}</span>)}
            {cells.map((d, i) => {
              if (!d) return <span key={i} />;
              const k = `${y}-${pad(m + 1)}-${pad(d)}`;
              return (
                <button type="button" key={i} onClick={() => setDraft(k)}
                  className={`dp-day ${k === draft ? 'sel' : ''} ${k === today ? 'today' : ''}`}
                  aria-pressed={k === draft}>{d}</button>
              );
            })}
          </div>
        )}

        <div className="dp-actions">
          {clearable && value ? <button type="button" className="dp-text left" onClick={() => onApply('')}>Clear</button> : <span />}
          <button type="button" className="dp-text" onClick={onClose}>Cancel</button>
          <button type="button" className="dp-text ok" disabled={!draft} onClick={() => onApply(draft)}>OK</button>
        </div>
      </div>
    </div>
  );
}

function DatePicker({ value, onChange, placeholder = 'Select date', clearable = false, label }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="pick-trigger" aria-haspopup="dialog" aria-label={label}
        onClick={() => setOpen(true)}>
        <span className={value ? '' : 'ph'}>
          {value ? fmt(value, { day: 'numeric', month: 'short', year: 'numeric' }) : placeholder}
        </span>
        <Icon name="calendar" size={19} />
      </button>
      {open && createPortal(
        <Calendar value={value} clearable={clearable} onClose={() => setOpen(false)}
          onApply={(v) => { onChange(v); setOpen(false); }} />, document.body)}
    </>
  );
}
export default DatePicker;
