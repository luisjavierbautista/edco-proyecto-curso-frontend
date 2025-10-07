import { useState, useEffect } from 'react'
import axios from 'axios'

function Empleados() {
  const [empleados, setEmpleados] = useState([])
  const [empresas, setEmpresas] = useState([])
  const [cajas, setCajas] = useState([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [editingEmpleado, setEditingEmpleado] = useState(null)
  const [formData, setFormData] = useState({
    numero_documento: '',
    nombre_completo: '',
    email: '',
    telefono: '',
    cargo: '',
    salario: '',
    empresa: '',
    caja_compensacion: '',
    fecha_contratacion: '',
    fecha_afiliacion: '',
    activo: true
  })
  const [error, setError] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [empleadosRes, empresasRes, cajasRes] = await Promise.all([
        axios.get('/api/empleados/'),
        axios.get('/api/empresas/'),
        axios.get('/api/cajas/')
      ])
      setEmpleados(empleadosRes.data)
      setEmpresas(empresasRes.data)
      setCajas(cajasRes.data)
    } catch (err) {
      setError('Error al cargar datos')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Preparar datos para enviar
    const dataToSend = {
      ...formData,
      caja_compensacion: formData.caja_compensacion || null,
      fecha_afiliacion: formData.fecha_afiliacion || null
    }

    try {
      if (editingEmpleado) {
        await axios.put(`/api/empleados/${editingEmpleado.id}/`, dataToSend)
      } else {
        await axios.post('/api/empleados/', dataToSend)
      }
      fetchData()
      handleCloseModal()
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al guardar')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este empleado?')) {
      try {
        await axios.delete(`/api/empleados/${id}/`)
        fetchData()
      } catch (err) {
        setError('Error al eliminar')
      }
    }
  }

  const handleEdit = (empleado) => {
    setEditingEmpleado(empleado)
    setFormData({
      numero_documento: empleado.numero_documento,
      nombre_completo: empleado.nombre_completo,
      email: empleado.email,
      telefono: empleado.telefono,
      cargo: empleado.cargo,
      salario: empleado.salario,
      empresa: empleado.empresa,
      caja_compensacion: empleado.caja_compensacion || '',
      fecha_contratacion: empleado.fecha_contratacion,
      fecha_afiliacion: empleado.fecha_afiliacion || '',
      activo: empleado.activo
    })
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingEmpleado(null)
    setFormData({
      numero_documento: '',
      nombre_completo: '',
      email: '',
      telefono: '',
      cargo: '',
      salario: '',
      empresa: '',
      caja_compensacion: '',
      fecha_contratacion: '',
      fecha_afiliacion: '',
      activo: true
    })
    setError('')
  }

  const getEmpresaNombre = (empresaId) => {
    const empresa = empresas.find(e => e.id === empresaId)
    return empresa?.razon_social || 'N/A'
  }

  const getCajaNombre = (cajaId) => {
    if (!cajaId) return 'Sin afiliación'
    const caja = cajas.find(c => c.id === cajaId)
    return caja?.nombre || 'N/A'
  }

  if (loading) {
    return <div className="loading">Cargando...</div>
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3>Empleados</h3>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Nuevo Empleado
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Documento</th>
              <th>Nombre</th>
              <th>Cargo</th>
              <th>Empresa</th>
              <th>Caja Compensación</th>
              <th>Salario</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {empleados.map(empleado => (
              <tr key={empleado.id}>
                <td>{empleado.numero_documento}</td>
                <td>{empleado.nombre_completo}</td>
                <td>{empleado.cargo}</td>
                <td>{empleado.empresa_detalle?.razon_social || getEmpresaNombre(empleado.empresa)}</td>
                <td>{empleado.caja_compensacion_detalle?.nombre || getCajaNombre(empleado.caja_compensacion)}</td>
                <td>${parseFloat(empleado.salario).toLocaleString()}</td>
                <td>
                  <span className={`status-badge ${empleado.activo ? 'status-active' : 'status-inactive'}`}>
                    {empleado.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button className="btn btn-primary" onClick={() => handleEdit(empleado)}>
                      Editar
                    </button>
                    <button className="btn btn-danger" onClick={() => handleDelete(empleado.id)}>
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
            <h3>{editingEmpleado ? 'Editar' : 'Nuevo'} Empleado</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Número de Documento:</label>
                  <input
                    type="text"
                    value={formData.numero_documento}
                    onChange={(e) => setFormData({ ...formData, numero_documento: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Nombre Completo:</label>
                  <input
                    type="text"
                    value={formData.nombre_completo}
                    onChange={(e) => setFormData({ ...formData, nombre_completo: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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

              <div className="form-row">
                <div className="form-group">
                  <label>Cargo:</label>
                  <input
                    type="text"
                    value={formData.cargo}
                    onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Salario:</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.salario}
                    onChange={(e) => setFormData({ ...formData, salario: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Empresa:</label>
                  <select
                    value={formData.empresa}
                    onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                    required
                  >
                    <option value="">Seleccione una empresa</option>
                    {empresas.map(empresa => (
                      <option key={empresa.id} value={empresa.id}>
                        {empresa.razon_social}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Caja de Compensación:</label>
                  <select
                    value={formData.caja_compensacion}
                    onChange={(e) => setFormData({ ...formData, caja_compensacion: e.target.value })}
                  >
                    <option value="">Sin afiliación</option>
                    {cajas.map(caja => (
                      <option key={caja.id} value={caja.id}>
                        {caja.nombre}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Fecha de Contratación:</label>
                  <input
                    type="date"
                    value={formData.fecha_contratacion}
                    onChange={(e) => setFormData({ ...formData, fecha_contratacion: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Fecha de Afiliación (opcional):</label>
                  <input
                    type="date"
                    value={formData.fecha_afiliacion}
                    onChange={(e) => setFormData({ ...formData, fecha_afiliacion: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.activo}
                    onChange={(e) => setFormData({ ...formData, activo: e.target.checked })}
                  />
                  {' '}Activo
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingEmpleado ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Empleados
