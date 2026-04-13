import React, { useState, useEffect } from 'react';
import { maintenanceService, propertyService } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import './MaintenanceRequestsPage.css';

const MaintenanceRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ propertyId: '', description: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [requestsRes, propertiesRes] = await Promise.all([
          maintenanceService.getRequests(),
          propertyService.getProperties(),
        ]);
        setRequests(requestsRes.data);
        setProperties(propertiesRes.data);
      } catch (err) {
        setError('Failed to load maintenance requests');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.propertyId || !formData.description) {
      setError('Please fill in all fields');
      return;
    }

    setSubmitting(true);
    try {
      await maintenanceService.createRequest(formData.propertyId, formData.description);
      const response = await maintenanceService.getRequests();
      setRequests(response.data);
      setFormData({ propertyId: '', description: '' });
      setShowForm(false);
    } catch (err) {
      setError('Failed to submit request');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="maintenance-page">
      <div className="page-header">
        <h1>Maintenance Requests</h1>
        <button
          className="submit-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Submit Request'}
        </button>
      </div>

      {error && <div className="alert error">{error}</div>}

      {showForm && (
        <div className="form-card">
          <h2>Submit Maintenance Request</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="property">Select Property</label>
              <select
                id="property"
                value={formData.propertyId}
                onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
              >
                <option value="">Choose a property...</option>
                {properties.map((prop) => (
                  <option key={prop.id} value={prop.id}>
                    {prop.address}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the maintenance issue..."
              />
            </div>

            <button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>
      )}

      {requests.length === 0 ? (
        <div className="empty-state">
          <p>No maintenance requests yet.</p>
        </div>
      ) : (
        <div className="requests-list">
          {requests.map((request) => (
            <div key={request.id} className="request-card">
              <div className="request-header">
                <h3>{request.address}</h3>
                <StatusBadge status={request.status} />
              </div>
              <div className="request-body">
                <p className="description">{request.description}</p>
                <div className="request-meta">
                  <span className="date">
                    {new Date(request.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MaintenanceRequestsPage;
