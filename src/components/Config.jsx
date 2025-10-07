import { useState } from 'react'

function Config({ baseURL, onBaseURLChange }) {
  const [url, setUrl] = useState(baseURL)

  const handleSave = () => {
    onBaseURLChange(url)
    alert('URL base actualizada correctamente')
  }

  return (
    <div className="config-section">
      <h2>⚙️ Configuración de la API</h2>
      <div className="form-group">
        <label>URL Base de la API:</label>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="http://127.0.0.1:8000"
        />
        <small style={{ color: '#7f8c8d', marginTop: '5px', display: 'block' }}>
          Ejemplo: http://127.0.0.1:8000 o http://localhost:8000
        </small>
      </div>
      <button className="btn btn-primary" onClick={handleSave}>
        Guardar Configuración
      </button>
    </div>
  )
}

export default Config
