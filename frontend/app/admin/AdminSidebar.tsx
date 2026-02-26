import Link from 'next/link'

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-blue-700 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

      <nav className="space-y-2">
        <a href="/admin/dashboard" className="block hover:bg-blue-600 p-2 rounded">
          Dashboard
        </a>
        <a href="/admin/decorations" className="block hover:bg-blue-600 p-2 rounded">
          Decoraciones
        </a>
        <a href="/admin/reservations" className="block hover:bg-blue-600 p-2 rounded">
          Reservas
        </a>
        <a href="/admin/calendar" className="block hover:bg-blue-600 p-2 rounded">
          Calendario
        </a>
      </nav>
    </aside>
  )
}
