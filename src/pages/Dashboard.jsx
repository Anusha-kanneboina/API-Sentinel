import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardStats } from '../features/dashboard/dashboardThunk';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

function Dashboard() {
  const dispatch = useDispatch();
  const { accessToken } = useSelector((state) => state.auth);
  const { stats, isLoading, error } = useSelector((state) => state.dashboard);

  useEffect(() => {
    if (accessToken) dispatch(fetchDashboardStats(accessToken));
  }, [dispatch, accessToken]);

  const cards = stats ? [
    { title: 'Total APIs', value: stats.total_apis ?? 0, icon: '⌁', tone: 'blue' },
    { title: 'Active APIs', value: stats.active_apis ?? 0, icon: '✓', tone: 'green' },
    { title: 'Inactive APIs', value: stats.inactive_apis ?? 0, icon: 'Ⅱ', tone: 'amber' },
    { title: 'Total Checks', value: stats.total_checks ?? 0, icon: '◷', tone: 'violet' },
    { title: 'Successful Checks', value: stats.successful_checks ?? 0, icon: '✓', tone: 'green' },
    { title: 'Failed Checks', value: stats.failed_checks ?? 0, icon: '!', tone: 'red' },
    { title: 'Overall Uptime', value: `${Number(stats.overall_uptime_percentage ?? 0).toFixed(2)}%`, icon: '◉', tone: 'blue' },
    { title: 'Average Response Time', value: `${Number(stats.average_response_time_ms ?? 0).toFixed(2)} ms`, icon: '↗', tone: 'violet' },
  ] : [];

  const success = Number(stats?.successful_checks ?? 0);
  const failed = Number(stats?.failed_checks ?? 0);
  const total = success + failed;
  const successWidth = total ? (success / total) * 100 : 0;
  const uptime = Math.max(0, Math.min(100, Number(stats?.overall_uptime_percentage ?? 0)));

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="dashboard-main">
        <header className="page-heading">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Dashboard</h1>
            <p className="page-subtitle">Monitor API health and performance from one place.</p>
          </div>
          <span className="live-pill"><span /> Live data</span>
        </header>

        {isLoading && <div className="state-panel">Loading dashboard statistics…</div>}
        {error && <div className="state-panel error-panel">{typeof error === 'string' ? error : JSON.stringify(error)}</div>}

        {stats && !isLoading && (
          <>
            <section className="stats-grid">
              {cards.map((card) => (
                <article className="stat-card" key={card.title}>
                  <div className={`stat-icon ${card.tone}`}>{card.icon}</div>
                  <p>{card.title}</p>
                  <h2>{card.value}</h2>
                </article>
              ))}
            </section>

            <section className="dashboard-insights">
              <article className="insight-card">
                <div className="insight-heading">
                  <div><p className="eyebrow">CHECK SUMMARY</p><h3>Successful vs failed checks</h3></div>
                  <span className="muted-label">{total} total</span>
                </div>
                <div className="stacked-track">
                  <span className="success-segment" style={{ width: `${successWidth}%` }} />
                  <span className="failed-segment" style={{ width: `${100 - successWidth}%` }} />
                </div>
                <div className="legend-row">
                  <span><i className="legend-dot success-dot" /> Successful <b>{success}</b></span>
                  <span><i className="legend-dot failed-dot" /> Failed <b>{failed}</b></span>
                </div>
              </article>

              <article className="insight-card uptime-card">
                <div><p className="eyebrow">RELIABILITY</p><h3>Overall uptime</h3></div>
                <div className="uptime-content">
                  <div className="uptime-ring" style={{ '--uptime': `${uptime}%` }}>
                    <div><strong>{uptime.toFixed(1)}%</strong><small>uptime</small></div>
                  </div>
                  <p>Based on recorded API check results.</p>
                </div>
              </article>
            </section>
          </>
        )}
        {!stats && !isLoading && !error && <div className="state-panel">No dashboard data available yet.</div>}
      </main>
    </div>
  );
}

export default Dashboard;
