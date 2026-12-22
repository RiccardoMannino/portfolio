'use client'

import { IconBrandGoogle } from '@tabler/icons-react'
import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import Button from './Button'

export function LoginButton() {
  const [loginError, setLoginError] = useState<string | null>(null)

  const handleLogin = async () => {
    setLoginError(null)

    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (error) {
        setLoginError('Impossibile avviare l’accesso con Google. Riprova.')
      }
    } catch {
      setLoginError('Impossibile avviare l’accesso con Google. Riprova.')
    } finally {
      window.location.replace('/')
    }
  }

  return (
    <>
      <Button
        onClick={handleLogin}
        className="shadow-foreground flex items-center gap-2 rounded-full border-2 border-black p-2 text-base text-black shadow-sm transition-all hover:cursor-pointer"
      >
        <IconBrandGoogle aria-hidden="true" className="h-5 w-5" />
        <span>Accedi con Google</span>
      </Button>
      {loginError && (
        <p role="alert" className="text-foreground text-sm">
          {loginError}
        </p>
      )}
    </>
  )
}

export function LogOut() {
  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    // Dopo il logout, puoi reindirizzare l'utente a una pagina specifica se vuoi.
    window.location.href = '/'
  }

  return (
    <Button
      onClick={handleLogout}
      className="shadow-foreground flex items-center gap-2 rounded-full border-2 border-black p-2 text-base text-black shadow-sm transition-all hover:cursor-pointer"
    >
      <IconBrandGoogle aria-hidden="true" className="h-5 w-5" />
      <span>Esci da Google</span>
    </Button>
  )
}
