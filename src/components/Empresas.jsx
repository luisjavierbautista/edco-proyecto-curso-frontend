import { useState, useEffect } from 'react'
import axios from 'axios'

function Empresas() {
  const [empresas, setEmpresas] = useState([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [editingEmpresa, setEditingEmpresa] = useState(null)
  const [formData, setFormData] = useState({
    nit: '',
    razon_social: '',
    ciudad: '',
    direccion: '',
    telefono: '',
    activa: true
  })
  const [error, setError] = useState('')

  useEffect(() => {
    fetchEmpresas()
  }, [])

  const fetchEmpresas = async () => {
    setLoading(true)
    try {
      const response = await axios.get('/api/empresas/')
      setEmpresas(response.data)
    } catch (err) {
      setError('Error al cargar empresas')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      if (editingEmpresa) {
        await axios.put(`/api/empresas/${editingEmpresa.id}/`, formData)
      } else {
        await axios.post('/api/empresas/', formData)
      }
      fetchEmpresas()
      handleCloseModal()
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al guardar')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta empresa?')) {
      try {
        await axios.delete(`/api/empresas/${id}/`)
        fetchEmpresas()
      } catch (err) {
        setError('Error al eliminar')
      }
    }
  }

  const handleEdit = (empresa) => {
    setEditingEmpresa(empresa)
    setFormData({
      nit: empresa.nit,
      razon_social: empresa.razon_social,
      ciudad: empresa.ciudad,
      direccion: empresa.direccion,
      telefono: empresa.telefono,
      activa: empresa.activa
    })
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingEmpresa(null)
    setFormData({
      nit: '',
      razon_social: '',
      ciudad: '',
      direccion: '',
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
        <h3>Empresas</h3>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Nueva Empresa
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>NIT</th>
              <th>Razón Social</th>
              <th>Ciudad</th>
              <th>Dirección</th>
              <th>Teléfono</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {empresas.map(empresa => (
              <tr key={empresa.id}>
                <td>{empresa.nit}</td>
                <td>{empresa.razon_social}</td>
                <td>{empresa.ciudad}</td>
                <td>{empresa.direccion}</td>
                <td>{empresa.telefono}</td>
                <td>
                  <span className={`status-badge ${empresa.activa ? 'status-active' : 'status-inactive'}`}>
                    {empresa.activa ? 'Activa' : 'Inactiva'}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button className="btn btn-primary" onClick={() => handleEdit(empresa)}>
                      Editar
                    </button>
                    <button className="btn btn-danger" onClick={() => handleDelete(empresa.id)}>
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
            <h3>{editingEmpresa ? 'Editar' : 'Nueva'} Empresa</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>NIT:</label>
                <input
                  type="text"
                  value={formData.nit}
                  onChange={(e) => setFormData({ ...formData, nit: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Razón Social:</label>
                <input
                  type="text"
                  value={formData.razon_social}
                  onChange={(e) => setFormData({ ...formData, razon_social: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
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
              </div>

              <div className="form-group">
                <label>Dirección:</label>
                <input
                  type="text"
                  value={formData.direccion}
                  onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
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
                  {editingEmpresa ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Empresas
