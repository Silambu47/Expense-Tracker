import { useState } from 'react';
import ExpenseSheet from './ExpenseSheet';
import TxnRow from './TxnRow';
import { Icon } from './icons';
import { inr, dayKey, todayKey } from './utils';
import './ExpenseForm.css';

function ExpenseForm({ onSaveExpenseData, expenses = [], updateExpense, deleteExpense }) {
  const [sheet, setSheet] = useState(null); // null = closed, {} = new, expense = edit

  const total = expenses.reduce((s, e) => s + Number(e.amount), 0);
  const month = todayKey().slice(0, 7);
  const monthTotal = expenses
    .filter((e) => dayKey(e.date).startsWith(month))
    .reduce((s, e) => s + Number(e.amount), 0);
  const categoriesUsed = new Set(expenses.map((e) => e.category)).size;
  const recent = [...expenses].slice(-5).reverse();

  const save = (data) => {
    if (sheet?.id) updateExpense(sheet.id, data);
    else onSaveExpenseData(data);
    setSheet(null);
  };

  const onFileSelected = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!Array.isArray(data)) return alert('Upload a JSON file containing an array of expenses.');
        data.forEach((x) => {
          if (x.description && x.amount && x.date && x.category) {
            onSaveExpenseData({ description: x.description, amount: Number(x.amount), date: new Date(x.date), category: x.category });
          }
        });
      } catch {
        alert('That file could not be read. Check that it is valid JSON.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-label">Spent this month</div>
        <div className="hero-amount">{inr(monthTotal)}</div>
        <div className="hero-stats">
          <div><b>{inr(total)}</b><span>All time</span></div>
          <div><b>{expenses.length}</b><span>Transactions</span></div>
          <div><b>{categoriesUsed}</b><span>Categories</span></div>
        </div>
      </section>

      <div className="home-actions">
        <button type="button" className="btn btn-primary" onClick={() => setSheet({})}>
          <Icon name="plus" size={20} /> Add expense
        </button>
        <label className="btn" title="Import from a JSON file">
          <Icon name="upload" size={19} /> Import
          <input type="file" accept=".json,application/json" onChange={onFileSelected} hidden />
        </label>
      </div>

      <div className="section-head"><h2>Recent</h2></div>
      {recent.length === 0 ? (
        <div className="empty"><b>Nothing here yet</b>Add your first expense to start tracking.</div>
      ) : (
        <div className="card txn-list recent-card">
          {recent.map((e) => <TxnRow key={e.id} expense={e} showDate onClick={() => setSheet(e)} />)}
        </div>
      )}

      {sheet && (
        <ExpenseSheet key={sheet.id || 'new'} expense={sheet} onSave={save}
          onDelete={sheet.id && deleteExpense ? () => { deleteExpense(sheet.id); setSheet(null); } : undefined}
          onClose={() => setSheet(null)} />
      )}
    </div>
  );
}
export default ExpenseForm;
