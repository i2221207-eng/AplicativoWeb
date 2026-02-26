'use client'

interface ReservationModalProps {
  reservation: any
  onClose: () => void
}

export default function ReservationModal({
  reservation,
  onClose
}: ReservationModalProps) {

  const totalPaid =
    reservation.Payments?.reduce(
      (acc: number, p: any) =>
        p.status === 'success' ? acc + Number(p.amount) : acc,
      0
    ) || 0

  const percentage = Math.min(
    (totalPaid / reservation.total_price) * 100,
    100
  )

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl p-10 overflow-y-auto max-h-[90vh]">

        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          Detalle de Reserva
        </h2>

        {/* INFORMACIÓN GENERAL */}
        <div className="grid grid-cols-2 gap-6 mb-8 text-gray-700">

          <div>
            <p><strong>Cliente:</strong> {reservation.User?.name}</p>
            <p><strong>Fecha:</strong> {reservation.event_date}</p>
            <p><strong>Dirección:</strong> {reservation.event_address}</p>
          </div>

          <div>
            <p><strong>Local:</strong> {reservation.Local?.name}</p>
            <p><strong>Total:</strong> S/ {reservation.total_price}</p>
            <p><strong>Estado:</strong> {reservation.status}</p>
          </div>

        </div>

        {/* PROGRESO DE PAGO */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-3">Progreso de Pago</h3>

          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-green-500 h-4 transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="mt-2 text-sm text-gray-600">
            S/ {totalPaid} pagado de S/ {reservation.total_price}
          </p>
        </div>

        {/* DECORACIONES */}
        <h3 className="text-xl font-semibold mb-4">
          Decoraciones Reservadas
        </h3>

        <div className="grid grid-cols-3 gap-6 mb-10">

          {reservation.Decorations?.map((dec: any, i: number) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-4 shadow">

              <p className="font-semibold mb-3">{dec.name}</p>

              {dec.images && dec.images[0] && (
                <img
                  src={`http://localhost:4000${dec.images[0].image_url}`}
                  className="w-full h-40 object-cover rounded-xl"
                />
              )}

            </div>
          ))}

        </div>

        {/* PAGOS */}
        <h3 className="text-xl font-semibold mb-4">
          Historial de Pagos
        </h3>

        <div className="space-y-3">

          {reservation.Payments?.map((p: any, i: number) => (
            <div
              key={i}
              className="flex justify-between bg-gray-100 p-4 rounded-xl"
            >
              <span>{p.payment_method}</span>
              <span>S/ {p.amount}</span>
              <span
                className={`font-semibold ${
                  p.status === 'success'
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                {p.status}
              </span>
            </div>
          ))}

        </div>

        <div className="flex justify-end mt-8">
          <button
            onClick={onClose}
            className="bg-gray-300 hover:bg-gray-400 px-6 py-3 rounded-xl"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  )
}