import { useEffect, useRef, useState } from 'react';
import { Icon } from './icons';
import './Pickers.css';

function Select({ value, options, onChange, label }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const down = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const key = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', down);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key); };
  }, [open]);

  const current = options.find((o) => o.value === value);
  return (
    <div className="select" ref={ref}>
      <button type="button" className={`pick-trigger ${open ? 'open' : ''}`} aria-haspopup="listbox"
        aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}>
        <span>{current?.label}</span>
        <Icon name="chevronDown" size={19} />
      </button>
      {open && (
        <ul className="menu" role="listbox">
          {options.map((o) => (
            <li key={o.value} role="option" aria-selected={o.value === value}>
              <button type="button" className={o.value === value ? 'on' : ''}
                onClick={() => { onChange(o.value); setOpen(false); }}>
                {o.label}{o.value === value && <Icon name="check" size={18} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default Select;
