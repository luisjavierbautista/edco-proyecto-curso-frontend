import { useState } from 'react'
import CajasCompensacion from './CajasCompensacion'
import Empresas from './Empresas'
import Empleados from './Empleados'

function Dashboard() {
  const [activeTab, setActiveTab] = useState('cajas')

  const tabs = [
    { id: 'cajas', label: '🏢 Cajas de Compensación' },
    { id: 'empresas', label: '🏭 Empresas' },
    { id: 'empleados', label: '👥 Empleados' }
  ]

  return (
    <div>
      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab === 'cajas' && <CajasCompensacion />}
        {activeTab === 'empresas' && <Empresas />}
        {activeTab === 'empleados' && <Empleados />}
      </div>
    </div>
  )
}

export default Dashboard
