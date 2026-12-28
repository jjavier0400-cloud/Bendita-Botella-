import { useEffect, useState } from 'react'
import { AGE_STORAGE_KEY } from '../lib/cart'

type AgeGateProps = {
  onVerified: () => void
}

export function AgeGate({ onVerified }: AgeGateProps) {
  const [denied, setDenied] = useState(false)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  function accept() {
    localStorage.setItem(AGE_STORAGE_KEY, 'yes')
    onVerified()
  }

  return (
    <div className="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div className="age-card">
        <img src="/images/logo-stacked-white.png" alt="Bendita Botella" />
        {denied ? (
          <>
            <h2 id="age-title">Consumo responsable</h2>
            <p>
              La venta de bebidas alcohólicas está prohibida a menores de 18 años.
              Gracias por respetar esta norma.
            </p>
          </>
        ) : (
          <>
            <h2 id="age-title">¿Eres mayor de 18 años?</h2>
            <p>Debes ser mayor de edad para entrar a Bendita Botella.</p>
            <div className="age-actions">
              <button className="btn btn-primary" type="button" onClick={accept}>
                Sí, soy mayor de 18
              </button>
              <button className="btn btn-ghost" type="button" onClick={() => setDenied(true)}>
                No
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
