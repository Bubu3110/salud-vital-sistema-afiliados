import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Toast from '../components/Toast';
import ConfirmDialog from '../components/ConfirmDialog';
import { afiliadosAPI } from '../services/api';
import './Afiliados.css';

const Afiliados = () => {
  const [afiliados, setAfiliados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingAfiliado, setEditingAfiliado] = useState(null);
  const [toast, setToast] = useState(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [afiliadoToDelete, setAfiliadoToDelete] = useState(null);
  const [formData, setFormData] = useState({
    numero_afiliado: '',
    nombre: '',
    apellido: '',
    dni: '',
    fecha_nacimiento: '',
    sexo: 'M',
    telefono: '',
    email: '',
    direccion: '',
    ciudad: '',
    provincia: '',
    codigo_postal: '',
    fecha_afiliacion: new Date().toISOString().split('T')[0],
    plan_id: '1',
    estado: 'activo'
  });

  useEffect(() => {
    fetchAfiliados();
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const fetchAfiliados = async () => {
    try {
      setLoading(true);
      const response = await afiliadosAPI.getAll();
      
      if (response.success) {
        setAfiliados(response.data);
      } else {
        setError('Error al cargar los afiliados');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Error al cargar los afiliados');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingAfiliado) {
        const response = await afiliadosAPI.update({ ...formData, id: editingAfiliado.id });
        if (response.success) {
          showToast('Afiliado actualizado correctamente', 'success');
          fetchAfiliados();
          closeModal();
        }
      } else {
        const response = await afiliadosAPI.create(formData);
        if (response.success) {
          showToast('Afiliado creado correctamente', 'success');
          fetchAfiliados();
          closeModal();
        }
      }
    } catch (err) {
      console.error('Error:', err);
      showToast('Error al guardar el afiliado', 'error');
    }
  };

  const handleEdit = (afiliado) => {
    setEditingAfiliado(afiliado);
    setFormData({
      numero_afiliado: afiliado.numero_afiliado,
      nombre: afiliado.nombre,
      apellido: afiliado.apellido,
      dni: afiliado.dni,
      fecha_nacimiento: afiliado.fecha_nacimiento,
      sexo: afiliado.sexo,
      telefono: afiliado.telefono || '',
      email: afiliado.email || '',
      direccion: afiliado.direccion || '',
      ciudad: afiliado.ciudad || '',
      provincia: afiliado.provincia || '',
      codigo_postal: afiliado.codigo_postal || '',
      fecha_afiliacion: afiliado.fecha_afiliacion,
      plan_id: afiliado.plan_id || '1',
      estado: afiliado.estado
    });
    setShowModal(true);
  };

  const handleDelete = (afiliado) => {
    setAfiliadoToDelete(afiliado);
    setShowConfirmDialog(true);
  };

  const confirmDelete = async () => {
    try {
      const response = await afiliadosAPI.delete(afiliadoToDelete.id);
      if (response.success) {
        showToast('Afiliado eliminado correctamente', 'success');
        fetchAfiliados();
      }
    } catch (err) {
      console.error('Error:', err);
      showToast('Error al eliminar el afiliado', 'error');
    } finally {
      setShowConfirmDialog(false);
      setAfiliadoToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowConfirmDialog(false);
    setAfiliadoToDelete(null);
  };

  const openNewModal = () => {
    setEditingAfiliado(null);
    setFormData({
      numero_afiliado: '',
      nombre: '',
      apellido: '',
      dni: '',
      fecha_nacimiento: '',
      sexo: 'M',
      telefono: '',
      email: '',
      direccion: '',
      ciudad: '',
      provincia: '',
      codigo_postal: '',
      fecha_afiliacion: new Date().toISOString().split('T')[0],
      plan_id: '1',
      estado: 'activo'
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingAfiliado(null);
  };

  const filteredAfiliados = afiliados.filter(afiliado =>
    afiliado.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    afiliado.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
    afiliado.dni.includes(searchTerm) ||
    afiliado.numero_afiliado.includes(searchTerm)
  );

  const getEstadoBadge = (estado) => {
    const badges = {
      'activo': { class: 'badge-success', text: 'Activo' },
      'suspendido': { class: 'badge-warning', text: 'Suspendido' },
      'baja': { class: 'badge-danger', text: 'Baja' }
    };
    
    const badge = badges[estado] || badges['activo'];
    return <span className={`badge ${badge.class}`}>{badge.text}</span>;
  };

  if (loading) {
    return (
      <Layout>
        <div className="page-loading">
          <div className="spinner-large"></div>
          <p>Cargando afiliados...</p>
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
          <button onClick={fetchAfiliados} className="btn-retry">
            Reintentar
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="afiliados-page">
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}

        {showConfirmDialog && (
          <ConfirmDialog
            isOpen={showConfirmDialog}
            title="Confirmar eliminación"
            message={`¿Está seguro que desea eliminar al afiliado ${afiliadoToDelete?.nombre} ${afiliadoToDelete?.apellido}?`}
            onConfirm={confirmDelete}
            onCancel={cancelDelete}
          />
        )}

        <div className="page-header">
          <div>
            <h1 className="page-title">Afiliados</h1>
            <p className="page-subtitle">
              {filteredAfiliados.length} afiliado{filteredAfiliados.length !== 1 ? 's' : ''} registrado{filteredAfiliados.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button className="btn-primary" onClick={openNewModal}>
            + Nuevo Afiliado
          </button>
        </div>

        <div className="page-toolbar">
          <div className="search-box">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="#666"/>
            </svg>
            <input
              type="text"
              placeholder="Buscar por nombre, apellido, DNI o número de afiliado..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {filteredAfiliados.length === 0 ? (
          <div className="empty-state">
            <p>No se encontraron afiliados</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>N° Afiliado</th>
                  <th>Nombre</th>
                  <th>Apellido</th>
                  <th>DNI</th>
                  <th>Plan</th>
                  <th>Teléfono</th>
                  <th>Email</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredAfiliados.map((afiliado) => (
                  <tr key={afiliado.id}>
                    <td className="td-bold">{afiliado.numero_afiliado}</td>
                    <td>{afiliado.nombre}</td>
                    <td>{afiliado.apellido}</td>
                    <td>{afiliado.dni}</td>
                    <td>{afiliado.plan_nombre || '-'}</td>
                    <td>{afiliado.telefono || '-'}</td>
                    <td>{afiliado.email || '-'}</td>
                    <td>{getEstadoBadge(afiliado.estado)}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-icon btn-edit" 
                          onClick={() => handleEdit(afiliado)}
                          title="Editar"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                          </svg>
                        </button>
                        <button 
                          className="btn-icon btn-delete" 
                          onClick={() => handleDelete(afiliado)}
                          title="Eliminar"
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showModal && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editingAfiliado ? 'Editar Afiliado' : 'Nuevo Afiliado'}</h2>
                <button className="modal-close" onClick={closeModal}>×</button>
              </div>
              
              <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Número de Afiliado *</label>
                    <input
                      type="text"
                      name="numero_afiliado"
                      value={formData.numero_afiliado}
                      onChange={handleInputChange}
                      required
                      placeholder="SV-001004"
                    />
                  </div>

                  <div className="form-group">
                    <label>DNI *</label>
                    <input
                      type="text"
                      name="dni"
                      value={formData.dni}
                      onChange={handleInputChange}
                      required
                      placeholder="12345678"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Nombre *</label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleInputChange}
                      required
                      placeholder="Juan"
                    />
                  </div>

                  <div className="form-group">
                    <label>Apellido *</label>
                    <input
                      type="text"
                      name="apellido"
                      value={formData.apellido}
                      onChange={handleInputChange}
                      required
                      placeholder="Pérez"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Fecha de Nacimiento *</label>
                    <input
                      type="date"
                      name="fecha_nacimiento"
                      value={formData.fecha_nacimiento}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Sexo *</label>
                    <select
                      name="sexo"
                      value={formData.sexo}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="M">Masculino</option>
                      <option value="F">Femenino</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Teléfono</label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      placeholder="1145678901"
                    />
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="email@ejemplo.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Dirección</label>
                  <input
                    type="text"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleInputChange}
                    placeholder="Av. Rivadavia 1234"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Ciudad</label>
                    <input
                      type="text"
                      name="ciudad"
                      value={formData.ciudad}
                      onChange={handleInputChange}
                      placeholder="Buenos Aires"
                    />
                  </div>

                  <div className="form-group">
                    <label>Provincia</label>
                    <input
                      type="text"
                      name="provincia"
                      value={formData.provincia}
                      onChange={handleInputChange}
                      placeholder="CABA"
                    />
                  </div>

                  <div className="form-group">
                    <label>Código Postal</label>
                    <input
                      type="text"
                      name="codigo_postal"
                      value={formData.codigo_postal}
                      onChange={handleInputChange}
                      placeholder="1406"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Plan *</label>
                    <select
                      name="plan_id"
                      value={formData.plan_id}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="1">Plan Básico</option>
                      <option value="2">Plan Intermedio</option>
                      <option value="3">Plan Premium</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Estado *</label>
                    <select
                      name="estado"
                      value={formData.estado}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="activo">Activo</option>
                      <option value="suspendido">Suspendido</option>
                      <option value="baja">Baja</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Fecha de Afiliación *</label>
                    <input
                      type="date"
                      name="fecha_afiliacion"
                      value={formData.fecha_afiliacion}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={closeModal}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn-primary">
                    {editingAfiliado ? 'Actualizar' : 'Guardar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Afiliados;