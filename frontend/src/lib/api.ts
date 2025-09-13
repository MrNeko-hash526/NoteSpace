export const API = () => {
  const env: any = (import.meta as any).env
  const base = env?.VITE_API_URL || 'http://localhost:4000'
  const token = () => localStorage.getItem('token')

  return {
    login: async (email: string, password: string) => {
      const res = await fetch(base + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
      if (!res.ok) throw await res.json()
      return res.json()
    },
    notes: async () => {
      const res = await fetch(base + '/notes', { headers: { Authorization: 'Bearer ' + token() } })
      if (!res.ok) throw await res.json()
      return res.json()
    },
    createNote: async (title: string, content: string) => {
      const res = await fetch(base + '/notes', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: JSON.stringify({ title, content }) })
      if (!res.ok) throw await res.json()
      return res.json()
    },
    deleteNote: async (id: string) => {
      const res = await fetch(base + '/notes/' + id, { method: 'DELETE', headers: { Authorization: 'Bearer ' + token() } })
      if (!res.ok) throw await res.json()
      return res.json()
    },
    upgrade: async (slug: string) => {
      const res = await fetch(base + '/tenants/' + slug + '/upgrade', { method: 'POST', headers: { Authorization: 'Bearer ' + token() } })
      if (!res.ok) throw await res.json()
      return res.json()
    },
  }
}
