'use client'

import { useState } from 'react'
import LoginModal from './LoginModal'
import RegisterModal from './RegisterModal'

export default function Header() {
  const [authModal, setAuthModal] = useState<'login' | 'register' | null>(null)

  return (
    <>
      <header className="flex justify-between items-center px-8 py-4 bg-white shadow">
        <h1 className="text-2xl font-bold text-purple-600">Wils</h1>

        <div className="flex gap-4">
          <button onClick={() => setAuthModal('login')}>
            Iniciar sesión
          </button>

          <button className="bg-purple-600 text-white px-4 py-2 rounded-xl">
            Reservar ahora
          </button>
        </div>
      </header>

      <LoginModal
        isOpen={authModal === 'login'}
        onClose={() => setAuthModal(null)}
        switchToRegister={() => setAuthModal('register')}
      />

      <RegisterModal
        isOpen={authModal === 'register'}
        onClose={() => setAuthModal(null)}
        switchToLogin={() => setAuthModal('login')}
      />
    </>
  )
}
