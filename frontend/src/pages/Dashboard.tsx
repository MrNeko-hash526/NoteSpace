import React, { useEffect, useState } from 'react'
import { API } from '../lib/api'

export default function Dashboard({ onUpgrade, onLogout }: { onUpgrade: () => void, onLogout: () => void }) {
  const api = API()
  const [notes, setNotes] = useState<Array<any>>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const tenant = (typeof localStorage !== 'undefined') ? JSON.parse(localStorage.getItem('tenant') || 'null') : null

  async function load() { const data = await api.notes(); setNotes(data || []) }
  useEffect(() => { load() }, [])

  async function create(e: any) {
    e.preventDefault(); await api.createNote(title, content); setTitle(''); setContent(''); load()
  }

  async function del(id: string) { await api.deleteNote(id); load() }

  const limitReached = tenant?.plan === 'FREE' && notes.length >= 3

  return (
    <div className="p-8">
      <header className="flex items-center justify-between mb-6">
        <h2 className="text-xl">{tenant?.name} — Notes</h2>
        <div>
          {limitReached && <button onClick={onUpgrade} className="mr-2 text-sm text-yellow-300">Upgrade to Pro</button>}
          <button onClick={onLogout} className="text-sm">Logout</button>
        </div>
      </header>

      <form onSubmit={create} className="mb-6 card">
        <input className="w-full mb-2 p-2 bg-transparent border border-gray-700" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea className="w-full mb-2 p-2 bg-transparent border border-gray-700" placeholder="Content" value={content} onChange={e => setContent(e.target.value)} />
        <button className="px-4 py-2 bg-white text-black" disabled={limitReached}>Create</button>
      </form>

      <div className="space-y-4">
        {notes.map(n => (
          <div key={n.id} className="card flex justify-between items-start">
            <div>
              <div className="font-semibold">{n.title}</div>
              <div className="text-sm text-muted">{n.content}</div>
            </div>
            <div>
              <button className="text-sm text-red-400" onClick={() => del(n.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
