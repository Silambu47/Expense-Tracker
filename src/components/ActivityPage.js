import { useMemo, useState } from 'react';
import ExpenseSheet from './ExpenseSheet';
import TxnRow from './TxnRow';
import Select from './Select';
import DatePicker from './DatePicker';
import { Icon } from './icons';
import { CATEGORY_NAMES, dayKey, dayLabel, inr } from './utils';
import './ActivityPage.css';

const SORTS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'highest', label: 'Highest amount' },
  { value: 'lowest', label: 'Lowest amount' },
];

function ActivityPage({ expenses, deleteExpense, updateExpense }) {
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [query, setQuery] = useState('');
  const [showMore, setShowMore] = useState(false);
  const [editing, setEditing] = useState(null);

  const sorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = expenses.filter((e) => {
      const k = dayKey(e.date);
      return (category === 'All' || e.category === category)
        && (!q || e.description.toLowerCase().includes(q))
        && (!from || k >= from) && (!to || k <= to);
    });
    return list.sort((a, b) => {
      if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'highest') return b.amount - a.amount;
      if (sortBy === 'lowest') return a.amount - b.amount;
      return new Date(b.date) - new Date(a.date);
    });
  }, [expenses, category, sortBy, from, to, query]);

  const byAmount = sortBy === 'highest' || sortBy === 'lowest';
  const groups = useMemo(() => {
    if (byAmount) return [{ key: 'all', label: 'Results', items: sorted }];
    const map = new Map();
    sorted.forEach((e) => { const k = dayKey(e.date); map.set(k, [...(map.get(k) || []), e]); });
    return [...map].map(([key, items]) => ({ key, label: dayLabel(key), items }));
  }, [sorted, byAmount]);

  const total = sorted.reduce((s, e) => s + Number(e.amount), 0);
  const filtered = category !== 'All' || from || to || query;
  const reset = () => { setCategory('All'); setFrom(''); setTo(''); setQuery(''); };

  return (
    <div className="activity">
      <div className="search-row">
        <label className="search">
          <Icon name="search" size={19} />
          <input type="text" placeholder="Search expenses" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <button type="button" className={`icon-btn ${showMore ? 'on' : ''}`} onClick={() => setShowMore(!showMore)}
          aria-label="Sort and date filters" aria-expanded={showMore}>
          <Icon name="filter" size={19} />
        </button>
      </div>

      {showMore && (
        <div className="card more-filters">
          <div className="fgroup"><span>Sort by</span>
            <Select value={sortBy} onChange={setSortBy} label="Sort by" options={SORTS} />
          </div>
          <div className="date-pair">
            <div className="fgroup"><span>From</span><DatePicker value={from} onChange={setFrom} placeholder="Any date" clearable label="From date" /></div>
            <div className="fgroup"><span>To</span><DatePicker value={to} onChange={setTo} placeholder="Any date" clearable label="To date" /></div>
          </div>
        </div>
      )}

      <div className="chip-row" role="tablist" aria-label="Category">
        {['All', ...CATEGORY_NAMES].map((c) => (
          <button key={c} type="button" role="tab" aria-selected={category === c}
            className={`filter-chip ${category === c ? 'on' : ''}`} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>

      <div className="activity-summary">
        <span>{sorted.length} {sorted.length === 1 ? 'expense' : 'expenses'}, {inr(total)}</span>
        {filtered && <button type="button" onClick={reset}>Clear filters</button>}
      </div>

      {sorted.length === 0 ? (
        <div className="empty"><b>No expenses found</b>{filtered ? 'Try a different search or clear the filters.' : 'Add an expense from Home.'}</div>
      ) : groups.map((g) => (
        <section key={g.key}>
          <div className="day-head">
            <span>{g.label}</span>
            <span>{inr(g.items.reduce((s, e) => s + Number(e.amount), 0))}</span>
          </div>
          <div className="card txn-list group-card">
            {g.items.map((e) => <TxnRow key={e.id} expense={e} showDate={byAmount} onClick={() => setEditing(e)} />)}
          </div>
        </section>
      ))}

      {editing && (
        <ExpenseSheet key={editing.id} expense={editing}
          onSave={(data) => { updateExpense(editing.id, data); setEditing(null); }}
          onDelete={() => { deleteExpense(editing.id); setEditing(null); }}
          onClose={() => setEditing(null)} />
      )}
    </div>
  );
}
export default ActivityPage;
