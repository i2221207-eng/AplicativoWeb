'use client'

import { useEffect } from 'react'
import { isAdmin } from '@/lib/auth'
import { useRouter } from 'next/navigation'

export default function AdminDashboard() {
  const router = useRouter()

  useEffect(() => {
    if (!isAdmin()) router.push('/login')
  }, [])

  return (
    <div>
      <h1>Panel Admin</h1>
      <ul>
        <li onClick={() => router.push('/admin/calendar')}>
          📆 Calendario
        </li>
        <li onClick={() => router.push('/admin/reservations')}>
          📋 Reservas
        </li>
      </ul>
    </div>
  )
}
