import { colorOf, inr } from './utils';

function TxnRow({ expense, onClick, showDate = false }) {
  const c = colorOf(expense.category);
  return (
    <button type="button" className="txn" onClick={onClick}>
      <span className="txn-badge" style={{ background: c + '24', color: c }}>
        {expense.category.charAt(0)}
      </span>
      <span className="txn-main">
        <div className="txn-title">{expense.description}</div>
        <div className="txn-sub">{expense.category}</div>
      </span>
      <span className="txn-right">
        <div className="txn-amt">{inr(expense.amount)}</div>
        {showDate && (
          <div className="txn-sub">
            {new Date(expense.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </div>
        )}
      </span>
    </button>
  );
}
export default TxnRow;
