import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // if "next" is in param, use it as the redirect URL
  const next = searchParams.get('next') ?? '/dashboard'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error) {
      // Successful auth! Redirect to the destination.
      return NextResponse.redirect(`${origin}${next}`)
    } else {
      console.error("Auth callback error:", error.message)
    }
  }

  // return the user to an error page if auth failed
  return NextResponse.redirect(`${origin}/login?error=auth-callback-failed`)
}
