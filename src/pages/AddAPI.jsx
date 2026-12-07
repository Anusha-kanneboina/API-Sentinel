import './AddAPI.css';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { createMonitoredApi } from '../features/apis/apisThunk';

function AddAPI() {
  const dispatch = useDispatch();

  const { accessToken } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    company: '',
    name: '',
    endpoint_url: '',
    method: 'GET',
    expected_status_code: 200,
    interval_seconds: 300,
    is_active: true,
  });

  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
      await dispatch(
        createMonitoredApi({
          token: accessToken,
          apiData: {
            ...formData,
            company: Number(formData.company),
            expected_status_code: Number(formData.expected_status_code),
            interval_seconds: Number(formData.interval_seconds),
          },
        })
      ).unwrap();

      setMessage('API added successfully!');

      setFormData({
        company: '',
        name: '',
        endpoint_url: '',
        method: 'GET',
        expected_status_code: 200,
        interval_seconds: 300,
        is_active: true,
      });

    } catch (error) {
      setMessage(JSON.stringify(error));
    }
  };

  
return (
  <div className="add-api-page">
    <div className="add-api-card">
      <h2>Add New API</h2>

      <form className="add-api-form" onSubmit={handleSubmit}>

        <input
          name="company"
          type="number"
          placeholder="Company ID"
          value={formData.company}
          onChange={handleChange}
          required
        />

        <input
          name="name"
          placeholder="API Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="endpoint_url"
          type="url"
          placeholder="API URL"
          value={formData.endpoint_url}
          onChange={handleChange}
          required
        />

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

        <input
          name="expected_status_code"
          type="number"
          placeholder="Expected Status Code"
          value={formData.expected_status_code}
          onChange={handleChange}
          required
        />

        <input
          name="interval_seconds"
          type="number"
          placeholder="Monitoring Interval (seconds)"
          value={formData.interval_seconds}
          onChange={handleChange}
          required
        />

        <button type="submit">Add API</button>

      </form>

      {message && (
        <p className="add-api-message">{message}</p>
      )}
    </div>
  </div>
);

}

export default AddAPI;
