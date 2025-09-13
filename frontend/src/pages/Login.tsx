import React, { useState } from 'react'
import { API } from '../lib/api'

export default function Login({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function submit(e: any) {
    e.preventDefault()
    const api = API()
    try {
      const data = await api.login(email, password)
      if (data.token) {
        localStorage.setItem('token', data.token)
        localStorage.setItem('tenant', JSON.stringify(data.tenant))
        onSuccess()
      }
    } catch (err: any) {
      alert(err?.error || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="w-full max-w-md card">
        <h1 className="text-2xl mb-4">Sign in</h1>
        <input className="w-full mb-2 p-2 bg-transparent border border-gray-700" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" className="w-full mb-4 p-2 bg-transparent border border-gray-700" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <button className="w-full p-2 bg-white text-black">Sign in</button>
      </form>
    </div>
  )
}
