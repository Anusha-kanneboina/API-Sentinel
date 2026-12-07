import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Sidebar from '../components/Sidebar';
import { fetchApiHistory } from '../features/apis/apisThunk';
import './APIHistory.css';

function APIHistory() {
  const dispatch = useDispatch();
  const location = useLocation();
  const apiItem = location.state?.api;
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({ search: '', status: '', sort_by: 'latest', start_date: '', end_date: '' });
  const [draft, setDraft] = useState(filters);

  const { accessToken } = useSelector((state) => state.auth);
  const { history, historyCount, historyLoading, historyError } = useSelector((state) => state.apis);
  const totalPages = Math.max(1, Math.ceil((historyCount || 0) / 10));

  useEffect(() => {
    if (accessToken && apiItem?.id) {
      const params = { page: currentPage, sort_by: filters.sort_by };
      if (filters.search.trim()) params.search = filters.search.trim();
      if (filters.status) params.status = filters.status;
      if (filters.start_date) params.start_date = filters.start_date;
      if (filters.end_date) params.end_date = filters.end_date;
      dispatch(fetchApiHistory({ token: accessToken, id: apiItem.id, params }));
    }
  }, [dispatch, accessToken, apiItem?.id, currentPage, filters]);

  const updateDraft = (event) => setDraft((current) => ({ ...current, [event.target.name]: event.target.value }));
  const applyFilters = (event) => {
    event.preventDefault();
    setCurrentPage(1);
    setFilters({ ...draft });
  };
  const clearFilters = () => {
    const defaults = { search: '', status: '', sort_by: 'latest', start_date: '', end_date: '' };
    setDraft(defaults);
    setFilters(defaults);
    setCurrentPage(1);
  };

  if (!apiItem) {
    return <div className="app-shell"><Sidebar /><main className="history-main"><div className="state-panel">API details not found. Open History from the Monitored APIs page.</div><Link to="/apis" className="back-button">Back to APIs</Link></main></div>;
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="history-main">
        <header className="page-heading history-heading">
          <div><p className="eyebrow">MONITORING DETAILS</p><h1>API Check History</h1><p className="page-subtitle">{apiItem.name} · {apiItem.endpoint_url}</p></div>
          <Link to="/apis" className="back-button">← Back to APIs</Link>
        </header>

        <form className="history-filters" onSubmit={applyFilters}>
          <input name="search" value={draft.search} onChange={updateDraft} placeholder="Search error message or status code…" aria-label="Search history" />
          <select name="status" value={draft.status} onChange={updateDraft} aria-label="Filter result">
            <option value="">All results</option><option value="success">Successful</option><option value="failed">Failed</option>
          </select>
          <select name="sort_by" value={draft.sort_by} onChange={updateDraft} aria-label="Sort history">
            <option value="latest">Newest first</option><option value="oldest">Oldest first</option><option value="fastest">Fastest response</option><option value="slowest">Slowest response</option>
          </select>
          <label>From <input type="date" name="start_date" value={draft.start_date} onChange={updateDraft} /></label>
          <label>To <input type="date" name="end_date" value={draft.end_date} onChange={updateDraft} /></label>
          <div className="filter-actions"><button className="apply-filter-button" type="submit">Apply filters</button><button className="clear-filter-button" type="button" onClick={clearFilters}>Clear</button></div>
        </form>

        {historyError && <div className="state-panel error-panel">{typeof historyError === 'string' ? historyError : JSON.stringify(historyError)}</div>}
        {historyLoading && <div className="state-panel">Loading check history…</div>}
        {!historyLoading && !historyError && history.length === 0 && <div className="state-panel">No history records match these filters.</div>}

        {!historyLoading && history.length > 0 && (
          <>
            <div className="history-summary"><strong>{historyCount}</strong> check records found <span> · Page {currentPage} of {totalPages}</span></div>
            <div className="history-table-container">
              <table className="history-table">
                <thead><tr><th>Check ID</th><th>Status code</th><th>Response time</th><th>Result</th><th>Error details</th><th>Checked at</th></tr></thead>
                <tbody>
                  {history.map((item) => (
                    <tr key={item.id}>
                      <td>#{item.id}</td><td>{item.status_code ?? 'N/A'}</td>
                      <td>{item.response_time_ms != null ? `${Number(item.response_time_ms).toFixed(2)} ms` : 'N/A'}</td>
                      <td><span className={`history-result ${item.is_successful ? 'history-success' : 'history-failed'}`}>{item.is_successful ? 'Successful' : 'Failed'}</span></td>
                      <td className="history-error-detail">{item.error_message || '—'}</td>
                      <td>{item.checked_at ? new Date(item.checked_at).toLocaleString() : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pagination">
              <button type="button" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage <= 1 || historyLoading}>← Previous</button>
              <span>Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong></span>
              <button type="button" onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={currentPage >= totalPages || historyLoading}>Next →</button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default APIHistory;
