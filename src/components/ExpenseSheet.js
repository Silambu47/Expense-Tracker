import { useEffect, useState } from 'react';
import { CATEGORIES, dayKey, todayKey } from './utils';
import { Icon } from './icons';
import DatePicker from './DatePicker';
import './ExpenseSheet.css';

// Bottom sheet used for adding and editing. Pass `expense` (with id) to edit.
function ExpenseSheet({ expense, onSave, onDelete, onClose }) {
  const editing = Boolean(expense && expense.id);
  const [desc, setDesc] = useState(expense?.description || '');
  const [amount, setAmount] = useState(expense?.amount ?? '');
  const [category, setCategory] = useState(expense?.category || '');
  const [date, setDate] = useState(expense?.date ? dayKey(expense.date) : todayKey());

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  const valid = desc.trim() && Number(amount) > 0 && category && date;

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    onSave({ description: desc.trim(), amount: Number(amount), date: new Date(date), category });
  };

  const remove = () => {
    if (window.confirm('Delete this expense?')) onDelete();
  };

  return (
    <div className="sheet-overlay" onClick={onClose}>
      <form className="sheet" onSubmit={submit} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grab" />
        <div className="sheet-head">
          <h2>{editing ? 'Edit expense' : 'New expense'}</h2>
          <button type="button" className="sheet-close" onClick={onClose} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
        </div>

        <label className="amount-field">
          <span>₹</span>
          <input type="number" inputMode="decimal" min="0.01" step="0.01" placeholder="0"
            value={amount} onChange={(e) => setAmount(e.target.value)} autoFocus={!editing} aria-label="Amount" />
        </label>

        <input className="field" type="text" placeholder="What was it for?" value={desc}
          onChange={(e) => setDesc(e.target.value)} aria-label="Description" />

        <div className="sheet-label">Category</div>
        <div className="cat-grid">
          {CATEGORIES.map((c) => (
            <button type="button" key={c.name} aria-pressed={category === c.name}
              className={`cat-chip ${category === c.name ? 'on' : ''}`}
              style={category === c.name ? { borderColor: c.color, background: c.color + '26' } : undefined}
              onClick={() => setCategory(c.name)}>
              <i style={{ background: c.color }} />{c.name}
            </button>
          ))}
        </div>

        <div className="sheet-label">Date</div>
        <DatePicker value={date} onChange={setDate} label="Date" />

        <div className="sheet-actions">
          {editing && onDelete && (
            <button type="button" className="btn btn-danger sheet-delete" onClick={remove} aria-label="Delete expense">
              <Icon name="trash" size={20} />
            </button>
          )}
          <button type="submit" className="btn btn-primary sheet-save" disabled={!valid}>
            {editing ? 'Save changes' : 'Add expense'}
          </button>
        </div>
      </form>
    </div>
  );
}
export default ExpenseSheet;
