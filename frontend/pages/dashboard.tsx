import useSWR from 'swr'
import { useEffect, useState } from 'react'

const fetcher = (url: string) => fetch(url, { headers: { Authorization: 'Bearer ' + localStorage.getItem('token') } }).then(r => r.json())

export default function Dashboard() {
  const tenant = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('tenant') || 'null') : null
  const { data: notes, mutate } = useSWR(() => process.env.NEXT_PUBLIC_API_URL + '/notes', fetcher)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  async function createNote(e: any) {
    e.preventDefault()
    await fetch(process.env.NEXT_PUBLIC_API_URL + '/notes', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + localStorage.getItem('token') }, body: JSON.stringify({ title, content }) })
    setTitle(''); setContent(''); mutate()
  }

  async function del(id: string) {
    await fetch(process.env.NEXT_PUBLIC_API_URL + '/notes/' + id, { method: 'DELETE', headers: { Authorization: 'Bearer ' + localStorage.getItem('token') } })
    mutate()
  }

  if (!notes) return <div className="p-8">Loading...</div>

  const limitReached = tenant?.plan === 'FREE' && notes.length >= 3

  return (
    <div className="p-8">
      <header className="flex items-center justify-between mb-6">
        <h2 className="text-xl">{tenant?.name} — Notes</h2>
        {limitReached && <div className="text-sm text-yellow-300">Free plan limit reached — ask an admin to upgrade</div>}
      </header>

      <form onSubmit={createNote} className="mb-6 card">
        <input className="w-full mb-2 p-2 bg-transparent border border-gray-700" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea className="w-full mb-2 p-2 bg-transparent border border-gray-700" placeholder="Content" value={content} onChange={e => setContent(e.target.value)} />
        <button className="px-4 py-2 bg-white text-black" disabled={limitReached}>Create</button>
      </form>

      <div className="space-y-4">
        {notes.map((n: any) => (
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
