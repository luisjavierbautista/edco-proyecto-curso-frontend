import { useState } from 'react'
import axios from 'axios'

function Login({ baseURL, onLogin, onBaseURLChange }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showConfig, setShowConfig] = useState(false)
  const [tempURL, setTempURL] = useState(baseURL)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await axios.post(`${baseURL}/api/token/`, {
        username,
        password
      })

      onLogin(response.data.access, { username })
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al iniciar sesión. Verifica tus credenciales y la URL de la API.')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveURL = () => {
    onBaseURLChange(tempURL)
    setShowConfig(false)
    alert('URL actualizada correctamente')
  }

  return (
    <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2>🔐 Iniciar Sesión</h2>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Usuario:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="admin"
          />
        </div>

        <div className="form-group">
          <label>Contraseña:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        </button>
      </form>

      <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #ecf0f1' }}>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setShowConfig(!showConfig)}
          style={{ width: '100%' }}
        >
          {showConfig ? 'Ocultar' : 'Configurar'} URL de la API
        </button>

        {showConfig && (
          <div style={{ marginTop: '15px' }}>
            <div className="form-group">
              <label>URL Base de la API:</label>
              <input
                type="text"
                value={tempURL}
                onChange={(e) => setTempURL(e.target.value)}
                placeholder="http://127.0.0.1:8000"
              />
              <small style={{ color: '#7f8c8d', marginTop: '5px', display: 'block' }}>
                Actual: {baseURL}
              </small>
            </div>
            <button className="btn btn-success" onClick={handleSaveURL} style={{ width: '100%' }}>
              Guardar URL
            </button>
          </div>
        )}
      </div>

      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#ecf0f1', borderRadius: '4px' }}>
        <small>
          <strong>Nota:</strong> Asegúrate de que el servidor Django esté corriendo en la URL configurada
          y que CORS esté habilitado correctamente.
        </small>
      </div>
    </div>
  )
}

export default Login
