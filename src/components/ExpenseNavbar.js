import './ExpenseNavbar.css';
import { Icon } from './icons';

const ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'activity', label: 'Activity' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' },
];

function ExpenseNavbar({ activeTab, setActiveTab }) {
  return (
    <nav className="mobile-navbar" aria-label="Main">
      <div className="navbar-container">
        {ITEMS.map((item) => (
          <button key={item.id} type="button"
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            aria-current={activeTab === item.id ? 'page' : undefined}
            onClick={() => setActiveTab(item.id)}>
            <Icon name={item.id} size={21} />
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
export default ExpenseNavbar;
