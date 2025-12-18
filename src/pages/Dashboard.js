import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { afiliadosAPI, planesAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalAfiliados: 0,
    totalPlanes: 0,
    afiliadosActivos: 0,
    afiliadosSuspendidos: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [afiliadosRes, planesRes] = await Promise.all([
          afiliadosAPI.getAll(),
          planesAPI.getAll()
        ]);

        if (afiliadosRes.success && planesRes.success) {
          const afiliados = afiliadosRes.data;
          const activos = afiliados.filter(a => a.estado === 'activo').length;
          const suspendidos = afiliados.filter(a => a.estado === 'suspendido').length;

          setStats({
            totalAfiliados: afiliados.length,
            totalPlanes: planesRes.data.length,
            afiliadosActivos: activos,
            afiliadosSuspendidos: suspendidos
          });
        }
      } catch (error) {
        console.error('Error al cargar estadísticas:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="dashboard-loading">
          <div className="spinner-large"></div>
          <p>Cargando estadísticas...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="dashboard">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">Resumen general del sistema</p>

        <div className="stats-grid">
          <div className="stat-card stat-card-primary">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3 className="stat-value">{stats.totalAfiliados}</h3>
              <p className="stat-label">Total Afiliados</p>
            </div>
          </div>

          <div className="stat-card stat-card-success">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3 className="stat-value">{stats.afiliadosActivos}</h3>
              <p className="stat-label">Afiliados Activos</p>
            </div>
          </div>

          <div className="stat-card stat-card-warning">
            <div className="stat-icon">⏸️</div>
            <div className="stat-content">
              <h3 className="stat-value">{stats.afiliadosSuspendidos}</h3>
              <p className="stat-label">Afiliados Suspendidos</p>
            </div>
          </div>

          <div className="stat-card stat-card-info">
            <div className="stat-icon">📋</div>
            <div className="stat-content">
              <h3 className="stat-value">{stats.totalPlanes}</h3>
              <p className="stat-label">Planes Disponibles</p>
            </div>
          </div>
        </div>

        <div className="dashboard-info">
          <div className="info-card">
            <h3>Bienvenido al Sistema Salud Vital</h3>
            <p>
              Este sistema permite gestionar afiliados, planes y toda la información 
              relacionada con la obra social.
            </p>
            <ul>
              <li>Gestión completa de afiliados</li>
              <li>Administración de planes de cobertura</li>
              <li>Consulta de información en tiempo real</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
