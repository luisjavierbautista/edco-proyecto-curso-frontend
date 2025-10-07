import { useState, useEffect } from 'react'
import axios from 'axios'

function CajasCompensacion() {
  const [cajas, setCajas] = useState([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [editingCaja, setEditingCaja] = useState(null)
  const [formData, setFormData] = useState({
    nombre: '',
    codigo: '',
    ciudad: '',
    telefono: '',
    activa: true
  })
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCajas()
  }, [])

  const fetchCajas = async () => {
    setLoading(true)
    try {
      const response = await axios.get('/api/cajas/')
      setCajas(response.data)
    } catch (err) {
      setError('Error al cargar cajas de compensación')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      if (editingCaja) {
        await axios.put(`/api/cajas/${editingCaja.id}/`, formData)
      } else {
        await axios.post('/api/cajas/', formData)
      }
      fetchCajas()
      handleCloseModal()
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al guardar')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta caja?')) {
      try {
        await axios.delete(`/api/cajas/${id}/`)
        fetchCajas()
      } catch (err) {
        setError('Error al eliminar')
      }
    }
  }

  const handleEdit = (caja) => {
    setEditingCaja(caja)
    setFormData({
      nombre: caja.nombre,
      codigo: caja.codigo,
      ciudad: caja.ciudad,
      telefono: caja.telefono,
      activa: caja.activa
    })
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingCaja(null)
    setFormData({
      nombre: '',
      codigo: '',
      ciudad: '',
      telefono: '',
      activa: true
    })
    setError('')
  }

  if (loading) {
    return <div className="loading">Cargando...</div>
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3>Cajas de Compensación</h3>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Nueva Caja
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Ciudad</th>
              <th>Teléfono</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cajas.map(caja => (
              <tr key={caja.id}>
                <td>{caja.codigo}</td>
                <td>{caja.nombre}</td>
                <td>{caja.ciudad}</td>
                <td>{caja.telefono}</td>
                <td>
                  <span className={`status-badge ${caja.activa ? 'status-active' : 'status-inactive'}`}>
                    {caja.activa ? 'Activa' : 'Inactiva'}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button className="btn btn-primary" onClick={() => handleEdit(caja)}>
                      Editar
                    </button>
                    <button className="btn btn-danger" onClick={() => handleDelete(caja.id)}>
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingCaja ? 'Editar' : 'Nueva'} Caja de Compensación</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Código:</label>
                <input
                  type="text"
                  value={formData.codigo}
                  onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Nombre:</label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Ciudad:</label>
                <input
                  type="text"
                  value={formData.ciudad}
                  onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Teléfono:</label>
                <input
                  type="text"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.activa}
                    onChange={(e) => setFormData({ ...formData, activa: e.target.checked })}
                  />
                  {' '}Activa
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingCaja ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default CajasCompensacion
