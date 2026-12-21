'use client'
import { useState } from 'react'
import { InfiniteMovingCards } from '../components/infinite-moving-cards'
import { LoginButton, LogOut } from './LoginOutButton' // Aggiusta il percorso del file
import ReviewForm from './ReviewForm' // Aggiusta il percorso del file
import Button from './Button'

type RealReview = {
  id: string
  created_at: string
  rating: number
  comment: string
  user_id: string
  persona: string | null
  user_avatar: string | null
}

type AuthenticatedUser = {
  id: string
  persona: string | null
}

type RecensioniProps = {
  reviews: RealReview[]
  currentUser: AuthenticatedUser | null
  authFailed?: boolean
  loginSucceeded?: boolean
  authMessage?: string | null
  reviewsFailed?: boolean
  reviewsError?: string | null
}

export function Recensioni({
  reviews,
  currentUser,
  authFailed = false,
  loginSucceeded = false,
  authMessage = null,
  reviewsFailed = false,
  reviewsError = null,
}: RecensioniProps) {
  const [recensioni, setRecensioni] = useState<boolean>(false)
  const hasReviews = reviews && reviews.length > 0
  const hasAlreadyReviewed = currentUser
    ? reviews.some((review) => review.user_id === currentUser.id)
    : false

  return (
    <div className="relative flex min-h-160 flex-col items-center justify-center gap-8 overflow-hidden rounded-md py-12 antialiased">
      {/* 1. Titolo della sezione */}
      <h1 className="text-foreground text-center text-[clamp(1.5rem,4vw,2.25rem)] font-bold">
        Recensioni
      </h1>

      {authFailed && (
        <p role="alert" className="text-foreground text-center">
          Accesso Google non completato. Verifica la chiave API Supabase, il
          provider Google e gli URL di redirect.
          {authMessage && (
            <span className="block">Dettaglio: {authMessage}</span>
          )}
        </p>
      )}
      {loginSucceeded && !currentUser && (
        <p role="alert" className="text-foreground text-center">
          Google ha completato l’accesso, ma il server non trova la sessione.
          {authMessage && (
            <span className="block">Dettaglio: {authMessage}</span>
          )}
        </p>
      )}
      {reviewsFailed && (
        <p role="alert" className="text-foreground text-center">
          Non è stato possibile caricare le recensioni. Verifica la
          configurazione e i permessi della tabella Supabase.
          {reviewsError && (
            <span className="block">Dettaglio: {reviewsError}</span>
          )}
        </p>
      )}

      {/* 2. Blocco di Azione Intermedio (Sotto il titolo, sopra il carosello) */}
      <div className="z-30 flex w-full max-w-md flex-col items-center gap-3 px-4">
        {currentUser ? (
          <div className="flex w-full flex-col items-center gap-2">
            <p className="text-foreground mb-2">
              Autenticato come{' '}
              <strong className="text-foreground">
                {currentUser.persona || 'utente Google'}
              </strong>
            </p>
            {hasAlreadyReviewed ? (
              <>
                <p className="text-foreground opacity-70">
                  Hai già lasciato una recensione.
                </p>
                <LogOut />
              </>
            ) : (
              <>
                {!recensioni && (
                  <Button
                    className="shadow-foreground bg-primary rounded-full border-2 border-black p-2 text-base font-semibold text-black shadow hover:cursor-pointer"
                    onClick={() => setRecensioni(!recensioni)}
                  >
                    Aggiungi recensione
                  </Button>
                )}
                {recensioni && (
                  <ReviewForm closeForm={() => setRecensioni(!recensioni)} />
                )}
                <LogOut />
                <span className="text-foreground text-base">Oppure</span>
              </>
            )}
          </div>
        ) : (
          <div className="bg-background/50 border-foreground shadow-foreground flex w-full flex-col items-center gap-3 rounded-2xl border-2 p-6 text-center shadow">
            <p className="text-foreground text-base">
              {hasReviews
                ? 'Accedi con Google per lasciare una recensione.'
                : 'Non ci sono ancora recensioni. Accedi con Google per lasciare la prima!'}
            </p>
            <LoginButton />
          </div>
        )}
      </div>

      {/* 3. Il Carosello delle Testimonianze (In fondo) */}
      {hasReviews && (
        <InfiniteMovingCards
          items={reviews}
          direction="right"
          speed="slow"
          className="mt-4"
        />
      )}
    </div>
  )
}
