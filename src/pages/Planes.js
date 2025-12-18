import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { planesAPI } from '../services/api';
import './Planes.css';

const Planes = () => {
  const [planes, setPlanes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPlanes();
  }, []);

  const fetchPlanes = async () => {
    try {
      setLoading(true);
      const response = await planesAPI.getAll();
      
      if (response.success) {
        setPlanes(response.data);
      } else {
        setError('Error al cargar los planes');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Error al cargar los planes');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0
    }).format(price);
  };

  if (loading) {
    return (
      <Layout>
        <div className="page-loading">
          <div className="spinner-large"></div>
          <p>Cargando planes...</p>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="page-error">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={fetchPlanes} className="btn-retry">
            Reintentar
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="planes-page">
        <div className="page-header">
          <div>
            <h1 className="page-title">Planes de Cobertura</h1>
            <p className="page-subtitle">
              {planes.length} plan{planes.length !== 1 ? 'es' : ''} disponible{planes.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {planes.length === 0 ? (
          <div className="empty-state">
            <p>No hay planes disponibles</p>
          </div>
        ) : (
          <div className="planes-grid">
            {planes.map((plan) => (
              <div key={plan.id} className="plan-card">
                <div className="plan-header">
                  <h3 className="plan-name">{plan.nombre}</h3>
                  <div className="plan-price">
                    <span className="price-amount">{formatPrice(plan.precio_mensual)}</span>
                    <span className="price-period">/mes</span>
                  </div>
                </div>

                <div className="plan-body">
                  <p className="plan-description">{plan.descripcion}</p>

                  <div className="plan-features">
                    <h4>Coberturas:</h4>
                    <div className="feature-item">
                      <div className="feature-icon">🏥</div>
                      <div className="feature-content">
                        <span className="feature-label">Ambulatoria</span>
                        <span className="feature-value">{plan.cobertura_ambulatoria}%</span>
                      </div>
                    </div>

                    <div className="feature-item">
                      <div className="feature-icon">🏨</div>
                      <div className="feature-content">
                        <span className="feature-label">Internación</span>
                        <span className="feature-value">{plan.cobertura_internacion}%</span>
                      </div>
                    </div>

                    <div className="feature-item">
                      <div className="feature-icon">💊</div>
                      <div className="feature-content">
                        <span className="feature-label">Medicamentos</span>
                        <span className="feature-value">{plan.cobertura_medicamentos}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="plan-status">
                    <span className={`status-badge ${plan.estado === 'activo' ? 'status-active' : 'status-inactive'}`}>
                      {plan.estado === 'activo' ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Planes;
