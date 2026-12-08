
import './AddAPI.css';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { createMonitoredApi } from '../features/apis/apisThunk';
import companyService from '../services/companyService';

function AddAPI() {
  const dispatch = useDispatch();
  const { accessToken } = useSelector((state) => state.auth);

  const [companies, setCompanies] = useState([]);
  const [loadingCompanies, setLoadingCompanies] = useState(true);
  const [companyError, setCompanyError] = useState('');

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

  useEffect(() => {
    const loadCompanies = async () => {
      try {
        const data = await companyService.getCompanies(accessToken);
        setCompanies(Array.isArray(data) ? data : data.results || []);
      } catch (error) {
        setCompanyError('Unable to load your companies. Please try again.');
      } finally {
        setLoadingCompanies(false);
      }
    };

    if (accessToken) {
      loadCompanies();
    }
  }, [accessToken]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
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

        {loadingCompanies ? (
          <p>Loading your companies...</p>
        ) : companyError ? (
          <p className="add-api-message">{companyError}</p>
        ) : companies.length === 0 ? (
          <div>
            <p>You haven't created a company yet.</p>
            <Link to="/companies">Create your company first</Link>
          </div>
        ) : (
          <form className="add-api-form" onSubmit={handleSubmit}>
            <select
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
            >
              <option value="">Select Company</option>
              {companies.map((company) => (
                <option key={company.id} value={company.id}>
                  {company.name}
                </option>
              ))}
            </select>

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
              min="1"
            />

            <button type="submit">Add API</button>
          </form>
        )}

        {message && <p className="add-api-message">{message}</p>}
      </div>
    </div>
  );
}

export default AddAPI;
