import React, { useState } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Upgrade from './pages/Upgrade'

export default function App() {
  const initial = (typeof localStorage !== 'undefined' && localStorage.getItem('token')) ? 'dashboard' : 'login'
  const [route, setRoute] = useState(initial as 'login'|'dashboard'|'upgrade')

  function navigate(r: 'login'|'dashboard'|'upgrade') { setRoute(r) }

  return (
    <div>
      {route === 'login' && <Login onSuccess={() => navigate('dashboard')} />}
      {route === 'dashboard' && <Dashboard onUpgrade={() => navigate('upgrade')} onLogout={() => { localStorage.clear(); navigate('login') }} />}
      {route === 'upgrade' && <Upgrade onBack={() => navigate('dashboard')} />}
    </div>
  )
}
