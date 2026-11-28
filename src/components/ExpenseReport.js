import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Icon } from './icons';
import { colorOf, inr, inrShort, dayKey } from './utils';
import './ExpenseReport.css';

const tip = {
  contentStyle: { background: '#1b2330', border: '1px solid rgba(255,255,255,.13)', borderRadius: 12, fontSize: 13 },
  itemStyle: { color: '#eef1f6' },
  labelStyle: { color: '#8c97a9' },
  cursor: { fill: 'rgba(255,255,255,.05)' },
};

function ExpenseReport({ expenses }) {
  const total = expenses.reduce((s, e) => s + Number(e.amount), 0);
  const avg = expenses.length ? total / expenses.length : 0;
  const highest = expenses.length ? Math.max(...expenses.map((e) => Number(e.amount))) : 0;

  const byCategory = Object.entries(
    expenses.reduce((acc, e) => ({ ...acc, [e.category]: (acc[e.category] || 0) + Number(e.amount) }), {})
  ).map(([name, value]) => ({ name, value, count: expenses.filter((e) => e.category === name).length }))
    .sort((a, b) => b.value - a.value);

  const byMonth = Object.entries(
    expenses.reduce((acc, e) => { const k = dayKey(e.date).slice(0, 7); acc[k] = (acc[k] || 0) + Number(e.amount); return acc; }, {})
  ).sort(([a], [b]) => (a < b ? -1 : 1)).slice(-6)
    .map(([k, amount]) => ({ month: new Date(k + '-01T00:00:00').toLocaleString('en-IN', { month: 'short' }), amount }));

  const top = byCategory[0];
  const topPct = top ? (top.value / total) * 100 : 0;

  const exportToCSV = () => {
    if (!expenses.length) return;
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = expenses.map((e) => [esc(e.category), esc(e.description), e.amount, dayKey(e.date)].join(','));
    const csv = ['Category,Description,Amount,Date', ...rows].join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `expenses_${dayKey(new Date())}.csv` });
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!expenses.length) {
    return <div className="empty"><b>No data yet</b>Add some expenses to see your reports.</div>;
  }

  return (
    <div className="report">
      <div className="report-tiles">
        <div className="tile"><span>Total</span><b>{inrShort(total)}</b></div>
        <div className="tile"><span>Average</span><b>{inrShort(avg)}</b></div>
        <div className="tile"><span>Highest</span><b>{inrShort(highest)}</b></div>
      </div>

      {top && (
        <div className="insight">
          <i style={{ background: colorOf(top.name) }} />
          <p>
            <strong>{top.name}</strong> makes up {topPct.toFixed(1)}% of your spending.
            {topPct > 50 && ` Consider setting a budget limit for it.`}
          </p>
        </div>
      )}

      <section className="card report-card">
        <h2>By category</h2>
        <div className="donut">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={byCategory} dataKey="value" innerRadius={70} outerRadius={96} paddingAngle={byCategory.length > 1 ? 3 : 0} stroke="none" cornerRadius={6}>
                {byCategory.map((c) => <Cell key={c.name} fill={colorOf(c.name)} />)}
              </Pie>
              <Tooltip {...tip} formatter={(v, n, p) => [inr(v), p.payload.name]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-center"><b>{inrShort(total)}</b><span>spent</span></div>
        </div>

        <div className="breakdown">
          {byCategory.map((c) => (
            <div className="bd-row" key={c.name}>
              <div className="bd-top">
                <div className="bd-name"><i style={{ background: colorOf(c.name) }} />
                  <div><div>{c.name}</div><small>{c.count} {c.count === 1 ? 'expense' : 'expenses'}</small></div>
                </div>
                <div className="bd-amt"><div>{inr(c.value)}</div><small>{((c.value / total) * 100).toFixed(1)}%</small></div>
              </div>
              <div className="bd-bar"><div style={{ width: `${(c.value / total) * 100}%`, background: colorOf(c.name) }} /></div>
            </div>
          ))}
        </div>
      </section>

      <section className="card report-card">
        <h2>By month</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={byMonth} margin={{ top: 8, right: 0, left: -8, bottom: 0 }}>
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#8c97a9', fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} width={48} tickFormatter={inrShort} tick={{ fill: '#8c97a9', fontSize: 12 }} />
            <Tooltip {...tip} formatter={(v) => [inr(v), 'Spent']} />
            <Bar dataKey="amount" fill="#e6b566" radius={[8, 8, 0, 0]} maxBarSize={44} animationDuration={600} />
          </BarChart>
        </ResponsiveContainer>
      </section>

      <button type="button" className="btn export-btn" onClick={exportToCSV}>
        <Icon name="download" size={19} /> Export as CSV
      </button>
    </div>
  );
}
export default ExpenseReport;
