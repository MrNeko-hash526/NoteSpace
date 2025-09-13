import { useRouter } from 'next/router'

export default function Upgrade() {
  const router = useRouter()
  const tenant = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('tenant') || 'null') : null

  async function upgrade() {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/tenants/' + tenant.slug + '/upgrade', { method: 'POST', headers: { Authorization: 'Bearer ' + localStorage.getItem('token') } })
    if (res.ok) {
      alert('Upgraded to Pro')
      router.push('/dashboard')
    } else {
      alert('Upgrade failed')
    }
  }

  return (
    <div className="p-8">
      <h2 className="text-xl mb-4">Upgrade {tenant?.name}</h2>
      <div className="card mb-4">Free plan: 3 notes. Pro: unlimited.</div>
      <button className="px-4 py-2 bg-white text-black" onClick={upgrade}>Upgrade to Pro</button>
    </div>
  )
}
