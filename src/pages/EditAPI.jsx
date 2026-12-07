
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import { updateMonitoredApi } from '../features/apis/apisThunk';
import './EditAPI.css';

function EditAPI() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { accessToken } = useSelector((state) => state.auth);

  const selectedApi = location.state?.api;

  const [formData, setFormData] = useState({
    name: selectedApi?.name || '',
    endpoint_url: selectedApi?.endpoint_url || '',
    method: selectedApi?.method || 'GET',
    expected_status_code: selectedApi?.expected_status_code ?? 200,
    interval_seconds: selectedApi?.interval_seconds ?? 300,
    is_active: selectedApi?.is_active ?? true,
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!selectedApi) {
    return (
      <div>
        <h2>API details not found.</h2>
        <button onClick={() => navigate('/apis')}>
          Back to APIs
        </button>
      </div>
    );
  }

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage('');
    setError('');

    try {
      await dispatch(
        updateMonitoredApi({
          token: accessToken,
          id: selectedApi.id,
          apiData: {
            ...formData,
            expected_status_code: Number(formData.expected_status_code),
            interval_seconds: Number(formData.interval_seconds),
          },
        })
      ).unwrap();

      setMessage('API updated successfully!');

      setTimeout(() => {
        navigate('/apis');
      }, 1000);

    } catch (err) {
      setError(JSON.stringify(err));
    }
  };

  return (
    <div className="edit-api-page">
      <div className="edit-api-card">
        <h1>Edit API</h1>
        <p>Update your monitored API details.</p>

        {message && <p className="edit-success">{message}</p>}
        {error && <p className="edit-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>API Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>API URL</label>
          <input
            type="url"
            name="endpoint_url"
            value={formData.endpoint_url}
            onChange={handleChange}
            required
          />

          <label>HTTP Method</label>
          <select
            name="method"
            value={formData.method}
            onChange={handleChange}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="PATCH">PATCH</option>
            <option value="DELETE">DELETE</option>
          </select>

          <label>Expected Status Code</label>
          <input
            type="number"
            name="expected_status_code"
            value={formData.expected_status_code}
            onChange={handleChange}
            required
          />

          <label>Monitoring Interval (seconds)</label>
          <input
            type="number"
            name="interval_seconds"
            value={formData.interval_seconds}
            onChange={handleChange}
            required
          />

          <label className="edit-checkbox">
            <input
              type="checkbox"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
            />
            Active Monitoring
          </label>

          <button type="submit">Update API</button>

          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate('/apis')}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditAPI;
