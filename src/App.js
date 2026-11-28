import './components/theme.css';
import { useState } from 'react';
import { useExpenses } from './hooks/useExpenses';
import ExpenseForm from './components/ExpenseForm';
import ActivityPage from './components/ActivityPage';
import ExpenseReport from './components/ExpenseReport';
import ExpenseNavbar from './components/ExpenseNavbar';
import './services/firebase';

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};

function App() {
  const { expenses, addExpense, deleteExpense, updateExpense } = useExpenses();
  const [activeTab, setActiveTab] = useState('home');

  const heads = {
    home: [greeting(), 'Your spending'],
    activity: ['Everything you logged', 'Activity'],
    reports: ['Where it goes', 'Reports'],
    settings: ['Preferences', 'Settings'],
  };
  const [kicker, title] = heads[activeTab];

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(expenses, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), { href: url, download: 'expenses_backup.json' });
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <main className="app-shell">
        <header className="page-head"><p>{kicker}</p><h1>{title}</h1></header>

        {activeTab === 'home' && (
          <ExpenseForm expenses={expenses} onSaveExpenseData={addExpense}
            updateExpense={updateExpense} deleteExpense={deleteExpense} />
        )}
        {activeTab === 'activity' && (
          <ActivityPage expenses={expenses} updateExpense={updateExpense} deleteExpense={deleteExpense} />
        )}
        {activeTab === 'reports' && <ExpenseReport expenses={expenses} />}
        {activeTab === 'settings' && (
          <div className="card" style={{ padding: 16 }}>
            <p>Save all your expenses to a JSON file. Use Import on Home to restore it.</p>
            <button type="button" className="btn btn-primary" onClick={exportBackup} disabled={!expenses.length}>
              Download backup
            </button>
          </div>
        )}
      </main>
      <ExpenseNavbar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
