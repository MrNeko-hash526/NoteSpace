import React from 'react'
import { API } from '../lib/api'

export default function Upgrade({ onBack }: { onBack: () => void }) {
  const tenant = JSON.parse(localStorage.getItem('tenant') || 'null')
  const api = API()

  async function upgrade() {
    const res = await api.upgrade(tenant.slug)
    if (res.success) { alert('Upgraded'); onBack() } else alert('Upgrade failed')
  }

  return (
    <div className="p-8">
      <h2 className="text-xl mb-4">Upgrade {tenant?.name}</h2>
      <div className="card mb-4">Free plan: 3 notes. Pro: unlimited.</div>
      <button className="px-4 py-2 bg-white text-black mr-2" onClick={upgrade}>Upgrade to Pro</button>
      <button className="px-4 py-2 bg-transparent" onClick={onBack}>Back</button>
    </div>
  )
}
