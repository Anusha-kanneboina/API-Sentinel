
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

import Sidebar from '../components/Sidebar';
import companyService from '../services/companyService';
import './Companies.css';

function Companies() {
  const { accessToken } = useSelector((state) => state.auth);

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    website: '',
  });

  const loadCompanies = async () => {
    try {
      setLoading(true);
      const data = await companyService.getCompanies(accessToken);
      setCompanies(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      setError('Unable to load companies. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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
    setError('');

    try {
      const newCompany = await companyService.createCompany(
        formData,
        accessToken
      );

      setCompanies((previous) => [newCompany, ...previous]);

      setFormData({
        name: '',
        description: '',
        website: '',
      });

      setMessage('Company created successfully!');
    } catch (err) {
      setError(JSON.stringify(err.response?.data || 'Unable to create company.'));
    }
  };

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="dashboard-main">
        <header className="page-heading">
          <div>
            <h1>Companies</h1>
            <p className="page-subtitle">
              Create and manage your companies.
            </p>
          </div>
        </header>

        <section className="companies-content">
          <div className="companies-form-card">
            <h2>Add New Company</h2>

            <form onSubmit={handleSubmit} className="companies-form">
              <input
                type="text"
                name="name"
                placeholder="Company Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <textarea
                name="description"
                placeholder="Company Description (optional)"
                value={formData.description}
                onChange={handleChange}
                rows="4"
              />

              <input
                type="url"
                name="website"
                placeholder="Company Website (optional)"
                value={formData.website}
                onChange={handleChange}
              />

              <button type="submit">Create Company</button>
            </form>

            {message && <p className="company-success">{message}</p>}
            {error && <p className="company-error">{error}</p>}
          </div>

          <div className="companies-list-card">
            <h2>Your Companies</h2>

            {loading ? (
              <p>Loading companies...</p>
            ) : companies.length === 0 ? (
              <p>No companies created yet.</p>
            ) : (
              companies.map((company) => (
                <div className="company-item" key={company.id}>
                  <div>
                    <h3>{company.name}</h3>
                    <p>Company ID: {company.id}</p>
                    {company.description && <p>{company.description}</p>}
                    {company.website && (
                      <a href={company.website} target="_blank" rel="noreferrer">
                        {company.website}
                      </a>
                    )}
                  </div>

                  <Link to="/add-api" className="company-add-api">
                    Add API
                  </Link>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Companies;
