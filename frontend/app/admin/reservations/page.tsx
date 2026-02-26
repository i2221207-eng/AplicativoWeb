'use client'

import { useEffect, useState } from 'react'
import { apiFetch } from '@/lib/api'
import { FaEye, FaTrash, FaChevronDown } from 'react-icons/fa'
import ReservationModal from './components/ReservationModal'

interface DecorationImage {
  image_url: string
}

interface Decoration {
  name: string
  images?: DecorationImage[]
}

interface Reservation {
  id: number
  event_date: string
  event_address: string
  total_price: number
  status: string
  User?: { name: string }
  Local?: { name: string }
  Decorations?: Decoration[]
}

export default function AdminReservations() {

  const [reservations, setReservations] = useState<Reservation[]>([])
  const [selected, setSelected] = useState<Reservation | null>(null)

  useEffect(() => {
    apiFetch('/reservations').then(setReservations)
  }, [])

  const updateStatus = async (id: number, status: string) => {
    const updated = await apiFetch(`/reservations/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    })

    setReservations(prev =>
      prev.map(r => r.id === id ? updated : r)
    )
  }

  const deleteReservation = async (id: number) => {
    if (!confirm('¿Eliminar reserva?')) return

    await apiFetch(`/reservations/${id}`, { method: 'DELETE' })

    setReservations(prev => prev.filter(r => r.id !== id))
  }

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'pending':
        return "bg-yellow-100 text-yellow-700 border border-yellow-300"
      case 'confirmed':
        return "bg-blue-100 text-blue-700 border border-blue-300"
      case 'partial_paid':
        return "bg-purple-100 text-purple-700 border border-purple-300"
      case 'paid':
        return "bg-green-100 text-green-700 border border-green-300"
      case 'cancelled':
        return "bg-red-100 text-red-700 border border-red-300"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="p-12 bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen">

      <h1 className="text-4xl font-bold mb-10 text-gray-800">
        Gestión de Reservas
      </h1>

      {/* HEADER */}
      <div className="grid grid-cols-12 px-10 py-5 text-lg font-bold text-gray-900 uppercase">
        <div className="col-span-1 text-center">#</div>
        <div className="col-span-2">Cliente</div>
        <div className="col-span-2">Local</div>
        <div className="col-span-2">Fecha</div>
        <div className="col-span-2">Total</div>
        <div className="col-span-1 text-center">Estado</div>
        <div className="col-span-2 text-center">Acciones</div>
      </div>

      <div className="space-y-4">

        {reservations.map((r, index) => (

          <div
            key={r.id}
            className="grid grid-cols-12 items-center px-10 py-5 rounded-2xl shadow-md bg-white hover:shadow-xl transition-all duration-300"
          >
            <div className="col-span-1 text-center font-bold text-gray-400">
              {index + 1}
            </div>

            <div className="col-span-2 font-semibold text-gray-800">
              {r.User?.name}
            </div>

            <div className="col-span-2 text-gray-600">
              {r.Local?.name}
            </div>

            <div className="col-span-2 text-gray-600">
              {r.event_date}
            </div>

            <div className="col-span-2 font-bold text-gray-800">
              S/ {r.total_price}
            </div>

            {/* ESTADO BONITO */}
            <div className="col-span-1 text-center relative group">

              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold cursor-pointer ${getStatusStyles(r.status)}`}>
                {r.status === 'pending' && 'Pendiente'}
                {r.status === 'confirmed' && 'Confirmado'}
                {r.status === 'partial_paid' && 'Parcial'}
                {r.status === 'paid' && 'Pagado'}
                {r.status === 'cancelled' && 'Cancelado'}
                <FaChevronDown size={12} />
              </div>

              {/* Dropdown */}
              <div className="absolute hidden group-hover:block bg-white shadow-xl rounded-xl mt-2 w-40 z-20">

                {['pending', 'confirmed', 'partial_paid', 'paid', 'cancelled'].map(status => (
                  <div
                    key={status}
                    onClick={() => updateStatus(r.id, status)}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                  >
                    {status}
                  </div>
                ))}

              </div>

            </div>

            {/* ACCIONES */}
            <div className="col-span-2 flex justify-center gap-4">

              <button
                onClick={() => setSelected(r)}
                className="bg-indigo-500 hover:bg-indigo-600 text-white p-3 rounded-xl transition hover:scale-110"
              >
                <FaEye size={16} />
              </button>

              <button
                onClick={() => deleteReservation(r.id)}
                className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-xl transition hover:scale-110"
              >
                <FaTrash size={16} />
              </button>

            </div>

          </div>
        ))}
      </div>

      {selected && (
        <ReservationModal
          reservation={selected}
          onClose={() => setSelected(null)}
        />
      )}

    </div>
  )
}