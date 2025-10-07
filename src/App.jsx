import { useState, useEffect } from 'react'
import axios from 'axios'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Config from './components/Config'

function App() {
  const [baseURL, setBaseURL] = useState(localStorage.getItem('apiBaseURL') || 'http://127.0.0.1:8000')
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [user, setUser] = useState(null)
  const [showConfig, setShowConfig] = useState(false)

  useEffect(() => {
    // Configurar axios con la base URL y token
    axios.defaults.baseURL = baseURL
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      // Verificar si el token es válido
      verifyToken()
    }
  }, [baseURL, token])

  const verifyToken = async () => {
    try {
      // Intentar obtener datos del usuario actual
      // Nota: necesitarías crear un endpoint /api/me/ en Django
      setUser({ authenticated: true })
    } catch (error) {
      // Si el token es inválido, limpiar
      handleLogout()
    }
  }

  const handleLogin = (newToken, userData) => {
    setToken(newToken)
    setUser(userData)
    localStorage.setItem('token', newToken)
    axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
  }

  const handleLogout = () => {
    setToken('')
    setUser(null)
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
  }

  const handleBaseURLChange = (newURL) => {
    setBaseURL(newURL)
    localStorage.setItem('apiBaseURL', newURL)
    axios.defaults.baseURL = newURL
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Sistema de Afiliación a Cajas de Compensación</h1>
        <p>Gestión de Empresas, Empleados y Cajas de Compensación</p>
        {token && (
          <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
            <button className="btn btn-secondary" onClick={() => setShowConfig(!showConfig)}>
              {showConfig ? 'Ocultar' : 'Mostrar'} Configuración
            </button>
            <button className="btn btn-danger" onClick={handleLogout}>
              Cerrar Sesión
            </button>
          </div>
        )}
      </div>

      {showConfig && (
        <Config
          baseURL={baseURL}
          onBaseURLChange={handleBaseURLChange}
        />
      )}

      {!token ? (
        <Login
          baseURL={baseURL}
          onLogin={handleLogin}
          onBaseURLChange={handleBaseURLChange}
        />
      ) : (
        <Dashboard baseURL={baseURL} />
      )}
    </div>
  )
}

export default App
