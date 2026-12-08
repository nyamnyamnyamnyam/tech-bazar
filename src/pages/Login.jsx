import { signInWithPopup } from 'firebase/auth'
import { GoogleAuthProvider } from 'firebase/auth'
import React, { useState } from 'react'
import { auth } from '../firebase'
import { useNavigate } from 'react-router'
import { SaveUsers } from '../api'

const provider = new GoogleAuthProvider()

// Ezek nem valódi hibák: a felhasználó bezárta az ablakot,
// vagy egy újabb popup-kérés megszakította az előzőt.
const IGNORED_ERRORS = ['auth/cancelled-popup-request', 'auth/popup-closed-by-user']

const Login = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [loginError, setLoginError] = useState('')

  const handleLogin = async () => {
    if (loading) return
    setLoading(true)
    setLoginError('')
    try {
      const result = await signInWithPopup(auth, provider)
      await SaveUsers(result.user)
      navigate('/')
    } catch (error) {
      if (!IGNORED_ERRORS.includes(error.code)) {
        console.error('Bejelentkezési hiba:', error)
        const code = error?.code ? `${error.code}: ` : ''
        const message = error instanceof Error ? error.message : String(error)
        setLoginError(`${code}${message}`)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='p-4 text-center'>
      <button className='btn btn-gray-950' onClick={handleLogin} disabled={loading}>
        {loading && <span className='loading loading-spinner loading-sm'></span>}
        Bejelentkezés Google fiókkal
      </button>
      {loginError && <p className='mt-3 text-error' role='alert'>{loginError}</p>}
    </div>
  )
}

export default Login
