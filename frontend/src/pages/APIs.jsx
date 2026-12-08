
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Sidebar from '../components/Sidebar';
import './APIs.css';

import {
  fetchMonitoredApis,
  deleteMonitoredApi,
  checkMonitoredApi,
} from '../features/apis/apisThunk';

function APIs() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [checkingId, setCheckingId] = useState(null);
  const [checkResults, setCheckResults] = useState({});
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [methodFilter, setMethodFilter] = useState('all');

  const { accessToken } = useSelector((state) => state.auth);
  const { apis, isLoading, error } = useSelector((state) => state.apis);

  useEffect(() => {
    if (accessToken) {
      dispatch(fetchMonitoredApis(accessToken));
    }
  }, [dispatch, accessToken]);

  const filteredApis = useMemo(() => {
    return apis.filter((item) => {
      const term = search.trim().toLowerCase();

      const matchesSearch =
        !term ||
        `${item.name} ${item.endpoint_url} ${item.method}`
          .toLowerCase()
          .includes(term);

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active'
          ? item.is_active
          : !item.is_active);

      const matchesMethod =
        methodFilter === 'all' || item.method === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [apis, search, statusFilter, methodFilter]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this API?')) {
      return;
    }

    try {
      await dispatch(
        deleteMonitoredApi({ token: accessToken, id })
      ).unwrap();

      setCheckResults((previous) => {
        const updated = { ...previous };
        delete updated[id];
        return updated;
      });
    } catch (deleteError) {
      window.alert(
        typeof deleteError === 'string'
          ? deleteError
          : JSON.stringify(deleteError)
      );
    }
  };

  const handleCheck = async (id) => {
    setCheckingId(id);

    setCheckResults((previous) => ({
      ...previous,
      [id]: null,
    }));

    try {
      const result = await dispatch(
        checkMonitoredApi({ token: accessToken, id })
      ).unwrap();

      setCheckResults((previous) => ({
        ...previous,
        [id]: result,
      }));
    } catch (checkError) {
      const errorMessage =
        typeof checkError === 'string'
          ? checkError
          : checkError?.error ||
            checkError?.detail ||
            JSON.stringify(checkError);

      setCheckResults((previous) => ({
        ...previous,
        [id]: { requestError: errorMessage },
      }));
    } finally {
      setCheckingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return 'Not available';

    return new Date(date).toLocaleString();
  };

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="apis-main">
        <header className="page-heading apis-page-heading">
          <div>
            <p className="eyebrow">MANAGEMENT</p>
            <h1>Monitored APIs</h1>
            <p className="page-subtitle">
              Manage endpoints and run health checks.
            </p>
          </div>

          <Link to="/add-api" className="add-api-button">
            + Add New API
          </Link>
        </header>

        <section className="api-toolbar">
          <input
            aria-label="Search APIs"
            type="search"
            placeholder="Search by API name, URL or method..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <select
            aria-label="Filter by method"
            value={methodFilter}
            onChange={(event) => setMethodFilter(event.target.value)}
          >
            <option value="all">All methods</option>
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="PATCH">PATCH</option>
            <option value="DELETE">DELETE</option>
          </select>
        </section>

        {isLoading && (
          <p className="state-panel">Loading monitored APIs...</p>
        )}

        {error && (
          <p className="state-panel error-panel">
            {typeof error === 'string'
              ? error
              : JSON.stringify(error)}
          </p>
        )}

        {!isLoading && filteredApis.length === 0 && (
          <div className="empty-message">
            <h3>
              {apis.length
                ? 'No matching APIs'
                : 'No monitored APIs found'}
            </h3>

            <p>
              {apis.length
                ? 'Try changing your search or filters.'
                : 'Add your first API to start monitoring.'}
            </p>
          </div>
        )}

        {filteredApis.length > 0 && (
          <div className="apis-table-container">
            <table className="apis-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Endpoint URL</th>
                  <th>Method</th>
                  <th>Monitoring</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApis.map((item) => {
                  const result = checkResults[item.id];

                  return (
                    <>
                      <tr key={item.id}>
                        <td>{item.id}</td>

                        <td className="api-name">{item.name}</td>

                        <td className="api-url">
                          {item.endpoint_url}
                        </td>

                        <td>
                          <span className="method-badge">
                            {item.method}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`status-badge ${
                              item.is_active
                                ? 'active-status'
                                : 'inactive-status'
                            }`}
                          >
                            {item.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </td>

                        <td className="action-buttons">
                          <button
                            className="check-button"
                            onClick={() => handleCheck(item.id)}
                            disabled={
                              checkingId === item.id ||
                              !item.is_active
                            }
                          >
                            {checkingId === item.id
                              ? 'Checking...'
                              : 'Check Now'}
                          </button>

                          <button
                            className="edit-button"
                            onClick={() =>
                              navigate('/edit-api', {
                                state: { api: item },
                              })
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => handleDelete(item.id)}
                          >
                            Delete
                          </button>

                          <button
                            className="history-button"
                            onClick={() =>
                              navigate('/api-history', {
                                state: { api: item },
                              })
                            }
                          >
                            History
                          </button>
                        </td>
                      </tr>

                      {result && (
                        <tr key={`${item.id}-result`}>
                          <td colSpan="6">
                            <div
                              className={`api-check-result ${
                                result.requestError ||
                                !result.is_successful
                                  ? 'result-failed'
                                  : 'result-success'
                              }`}
                            >
                              <h4>
                                {result.requestError
                                  ? 'Check Failed'
                                  : result.is_successful
                                    ? 'API is UP'
                                    : 'API is DOWN'}
                              </h4>

                              {result.requestError ? (
                                <p>
                                  {result.requestError}
                                </p>
                              ) : (
                                <div className="check-result-details">
                                  <span>
                                    <strong>HTTP Status:</strong>{' '}
                                    {result.status_code ?? 'N/A'}
                                  </span>

                                  <span>
                                    <strong>Response Time:</strong>{' '}
                                    {result.response_time_ms != null
                                      ? `${result.response_time_ms} ms`
                                      : 'N/A'}
                                  </span>

                                  <span>
                                    <strong>Checked At:</strong>{' '}
                                    {formatDate(result.checked_at)}
                                  </span>

                                  {result.error_message && (
                                    <p>
                                      <strong>Error:</strong>{' '}
                                      {result.error_message}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}

                      {checkingId === item.id && !result && (
                        <tr key={`${item.id}-loading`}>
                          <td colSpan="6">
                            <p className="check-loading">
                              Checking API health...
                            </p>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="table-footnote">
          Showing {filteredApis.length} of {apis.length} monitored APIs
        </p>
      </main>
    </div>
  );
}

export default APIs;
