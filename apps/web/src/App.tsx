import { useEffect, useState } from 'react'
import './App.css'
import { getApiHealth } from './lib/api'

function App() {
  const [apiStatus, setApiStatus] = useState<'loading' | 'online' | 'offline'>(
    'loading',
  )

  useEffect(() => {
    let isMounted = true

    getApiHealth()
      .then((health) => {
        if (isMounted) {
          setApiStatus(health.status === 'ok' ? 'online' : 'offline')
        }
      })
      .catch(() => {
        if (isMounted) {
          setApiStatus('offline')
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-12">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-normal text-cyan-300">
            Ambiente local
          </p>
          <h1 className="text-4xl font-semibold tracking-normal sm:text-6xl">
            AgendaFlow AI
          </h1>
          <p className="mt-4 text-xl text-slate-300">Ambiente em execução</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <StatusCard label="Web" value="online" />
          <StatusCard
            label="API"
            value={
              apiStatus === 'loading'
                ? 'Verificando...'
                : apiStatus === 'online'
                  ? 'API online'
                  : 'API indisponível'
            }
          />
          <StatusCard label="Gateway" value="Aguardando health check" />
        </div>
      </section>
    </main>
  )
}

function StatusCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-md border border-slate-800 bg-slate-900 p-5">
      <h2 className="text-sm font-medium uppercase tracking-normal text-slate-400">
        {label}
      </h2>
      <p className="mt-3 text-lg font-semibold text-white">{value}</p>
    </article>
  )
}

export default App
