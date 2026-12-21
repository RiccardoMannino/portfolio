'use client'

import { useEffect, useRef } from 'react'
import { createClient } from '@/utils/supabase/client'

export default function OAuthCodeHandler({ code }: { code?: string }) {
  const handled = useRef(false)

  useEffect(() => {
    if (!code || handled.current) return
    handled.current = true
    window.history.replaceState(null, '', window.location.pathname)

    const completeLogin = async () => {
      try {
        const supabase = createClient()
        const { error } = await supabase.auth.exchangeCodeForSession(code)

        if (error) {
          const params = new URLSearchParams({
            authError: 'callback',
            authMessage: error.message,
          })
          window.location.replace(`/?${params.toString()}`)
          return
        }

        window.location.replace('/?login=success')
      } catch {
        const params = new URLSearchParams({
          authError: 'callback',
          authMessage: 'Errore di rete durante il completamento del login.',
        })
        window.location.replace(`/?${params.toString()}`)
      }
    }

    void completeLogin()
  }, [code])

  return null
}
