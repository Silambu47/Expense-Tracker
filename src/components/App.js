import { useEffect, useState } from 'react';
import './theme.css';
import ExpenseForm from './ExpenseForm';
import ActivityPage from './ActivityPage';
import ExpenseReport from './ExpenseReport';
import ExpenseNavbar from './ExpenseNavbar';

const KEY = 'expenses-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const newId = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};

function App() {
  const [expenses, setExpenses] = useState(load);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(expenses)); }, [expenses]);

  const addExpense = (data) => setExpenses((prev) => [...prev, { id: newId(), ...data }]);
  const updateExpense = (id, data) => setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)));
  const deleteExpense = (id) => setExpenses((prev) => prev.filter((e) => e.id !== id));

  const heads = {
    home: [greeting(), 'Your spending'],
    activity: ['Everything you logged', 'Activity'],
    reports: ['Where it goes', 'Reports'],
    settings: ['Your data', 'Settings'],
  };
  const [kicker, title] = heads[activeTab];

  return (
    <div className="app">
      <main className="app-shell">
        <header className="page-head"><p>{kicker}</p><h1>{title}</h1></header>

        {activeTab === 'home' && (
          <ExpenseForm expenses={expenses} onSaveExpenseData={addExpense} updateExpense={updateExpense} deleteExpense={deleteExpense} />
        )}
        {activeTab === 'activity' && (
          <ActivityPage expenses={expenses} updateExpense={updateExpense} deleteExpense={deleteExpense} />
        )}
        {activeTab === 'reports' && <ExpenseReport expenses={expenses} />}
        {activeTab === 'settings' && (
          <div className="card">
            <p style={{ marginTop: 0 }}>{expenses.length} expenses are saved on this device.</p>
            <button type="button" className="btn btn-danger" disabled={!expenses.length}
              onClick={() => window.confirm('Delete all expenses? This cannot be undone.') && setExpenses([])}>
              Delete all expenses
            </button>
          </div>
        )}
      </main>
      <ExpenseNavbar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
export default App;
