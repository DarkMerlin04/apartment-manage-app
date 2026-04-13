import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { propertyService, leaseService } from '../services/api';
import './PropertyDetailPage.css';

const PropertyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [lease, setLease] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propertyRes, leasesRes] = await Promise.all([
          propertyService.getPropertyById(id),
          leaseService.getLeases(),
        ]);

        setProperty(propertyRes.data);

        const currentLease = leasesRes.data.find((l) => l.property_id === id);
        if (currentLease) {
          setLease(currentLease);
        }
      } catch (err) {
        setError('Failed to load property details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="alert error">{error}</div>;
  if (!property) return <div className="alert error">Property not found</div>;

  return (
    <div className="property-detail-page">
      <button className="back-btn" onClick={() => navigate('/properties')}>
        ← Back to Properties
      </button>

      <div className="property-detail-container">
        <div className="property-info">
          <h1>{property.address}</h1>
          <div className="address-line">
            <p>
              {property.city}, {property.state} {property.zip_code}
            </p>
          </div>

          <div className="details-grid">
            <div className="detail-item">
              <span className="label">Bedrooms</span>
              <span className="value">{property.bedrooms}</span>
            </div>
            <div className="detail-item">
              <span className="label">Bathrooms</span>
              <span className="value">{property.bathrooms}</span>
            </div>
            <div className="detail-item">
              <span className="label">Monthly Rent</span>
              <span className="value">${property.monthly_rent}</span>
            </div>
          </div>
        </div>

        {lease && (
          <div className="lease-info card">
            <h2>Lease Information</h2>
            <div className="lease-details">
              <div className="detail-row">
                <span className="label">Lease Start Date:</span>
                <span className="value">{new Date(lease.start_date).toLocaleDateString()}</span>
              </div>
              <div className="detail-row">
                <span className="label">Lease End Date:</span>
                <span className="value">{new Date(lease.end_date).toLocaleDateString()}</span>
              </div>
              <div className="detail-row">
                <span className="label">Monthly Rent:</span>
                <span className="value">${lease.monthly_rent}</span>
              </div>
              {lease.lease_document_url && (
                <div className="detail-row">
                  <a href={lease.lease_document_url} target="_blank" rel="noopener noreferrer" className="document-link">
                    📄 View Lease Document
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyDetailPage;
