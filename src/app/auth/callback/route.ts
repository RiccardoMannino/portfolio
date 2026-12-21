import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const homeUrl = new URL('/', origin)
  const providerError = searchParams.get('error')

  if (providerError || !code) {
    homeUrl.searchParams.set('authError', 'oauth')
    homeUrl.searchParams.set(
      'authMessage',
      searchParams.get('error_description') ||
        providerError ||
        'Il provider non ha restituito il codice di accesso.',
    )
    return NextResponse.redirect(homeUrl)
  }

  const cookieStore = await cookies()
  const response = NextResponse.redirect(homeUrl)
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
            response.cookies.set(name, value, options)
          })
        },
      },
    },
  )

  const { error } = await supabase.auth.exchangeCodeForSession(code)

  if (error) {
    console.error('Supabase OAuth callback failed:', error.message)
    homeUrl.searchParams.set('authError', 'callback')
    homeUrl.searchParams.set('authMessage', error.message)
    return NextResponse.redirect(homeUrl)
  }

  homeUrl.searchParams.set('login', 'success')
  response.headers.set('Location', homeUrl.toString())
  return response
}
