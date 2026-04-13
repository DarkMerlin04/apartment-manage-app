import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { propertyService } from '../services/api';
import './PropertiesPage.css';

const PropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await propertyService.getProperties();
        setProperties(response.data);
      } catch (err) {
        setError('Failed to load properties');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="properties-page">
      <h1>My Properties</h1>

      {error && <div className="alert error">{error}</div>}

      {properties.length === 0 ? (
        <div className="empty-state">
          <p>No properties assigned yet.</p>
        </div>
      ) : (
        <div className="properties-grid">
          {properties.map((property) => (
            <Link key={property.id} to={`/properties/${property.id}`} className="property-card">
              <div className="property-header">
                <h3>{property.address}</h3>
              </div>
              <div className="property-details">
                <p>
                  <strong>Location:</strong> {property.city}, {property.state} {property.zip_code}
                </p>
                <p>
                  <strong>Bedrooms:</strong> {property.bedrooms} | <strong>Bathrooms:</strong>{' '}
                  {property.bathrooms}
                </p>
                <p className="rent">
                  <strong>Monthly Rent:</strong> ${property.monthly_rent}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default PropertiesPage;
