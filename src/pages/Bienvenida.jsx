import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import PruebaSemana from '../components/PruebaSemana'

const boton = 'block rounded-2xl px-8 py-4 text-center font-extrabold'
const tarjeta = 'flex flex-col rounded-[2rem] p-7'

export default function Bienvenida() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-5 md:px-8">
      <header className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-3 text-lg font-extrabold">
          <Logo className="size-9" />
          Practihoras
        </p>
        <Link
          to="/ingreso"
          className="rounded-2xl bg-lila-suave px-4 py-3 font-extrabold text-primario"
        >
          Ingresar
        </Link>
      </header>

      <main>
        <section className="mt-4 grid items-center gap-7 rounded-[2.5rem] bg-lila p-3 pt-7 sm:p-8 lg:grid-cols-2 lg:p-14">
          <div className="px-2 sm:px-0">
            <h1 className="text-4xl leading-tight font-extrabold sm:text-5xl xl:text-6xl">
              ¿Cuántas horas <br />
              de prácticas <br />
              te faltan?
            </h1>
            <p className="mt-4 text-lg font-semibold text-tinta-suave">
              Marca el día que viniste y <br />
              la app suma tus horas sola.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/crear-cuenta" className={`${boton} bg-primario text-white`}>
                Crear mi cuenta
              </Link>
              <Link to="/ingreso" className={`${boton} bg-white text-primario`}>
                Ya tengo cuenta
              </Link>
            </div>
          </div>
          <PruebaSemana />
        </section>

        <h2 className="mt-12 mb-5 text-3xl font-extrabold">Así de simple funciona</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <article className={`${tarjeta} bg-white`}>
            <div aria-hidden="true" className="flex h-28 items-center gap-2 font-extrabold">
              <span className="rounded-2xl bg-lila px-4 py-3">8 h</span>
              <span className="rounded-2xl bg-celeste px-4 py-3">4 h</span>
              <span className="rounded-2xl bg-rosa px-4 py-3">0 h</span>
            </div>
            <h3 className="mt-4 text-xl font-extrabold">Marca tu día</h3>
            <p className="mt-1 font-semibold text-tinta-suave">
              Día completo son 8 horas, medio día son 4. Si faltaste, también lo anotas.
            </p>
          </article>

          <article className={`${tarjeta} bg-celeste-suave`}>
            <svg viewBox="0 0 100 100" className="size-28" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                className="stroke-white"
                strokeWidth="14"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                className="stroke-primario"
                strokeWidth="14"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray="62 100"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <h3 className="mt-4 text-xl font-extrabold">Mira tu avance</h3>
            <p className="mt-1 font-semibold text-tinta-suave">
              Ve cuántas horas llevas, cuántas te faltan y qué días viniste.
            </p>
          </article>

          <article className={`${tarjeta} bg-amarillo`}>
            <svg viewBox="0 0 110 100" className="h-28 w-31 self-start" aria-hidden="true">
              <rect x="4" y="14" width="80" height="72" rx="18" className="fill-white" />
              <path
                d="M4 38v-6a18 18 0 0 1 18-18h44a18 18 0 0 1 18 18v6z"
                className="fill-primario"
              />
              <rect x="22" y="4" width="6" height="20" rx="3" className="fill-tinta" />
              <rect x="60" y="4" width="6" height="20" rx="3" className="fill-tinta" />
              <circle cx="80" cy="66" r="24" className="fill-tinta" />
              <path
                d="M69 66l8 8 15-16"
                fill="none"
                className="stroke-white"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3 className="mt-4 text-xl font-extrabold">Conoce tu fecha final</h3>
            <p className="mt-1 font-semibold text-tinta-suave">
              La app calcula cuándo terminas, sin contar los feriados.
            </p>
          </article>
        </div>

        <section className="mt-12 flex flex-col gap-6 rounded-[2.5rem] bg-tinta p-7 text-white md:flex-row md:items-center md:justify-between lg:px-14">
          <div>
            <h2 className="text-3xl font-extrabold">Empieza con los días que ya viniste</h2>
            <p className="mt-2 font-semibold text-lila">
              Úsala en tu celular o en tu laptop. Solo tú ves tus registros.
            </p>
          </div>
          <Link to="/crear-cuenta" className={`${boton} shrink-0 bg-lila text-tinta`}>
            Crear mi cuenta
          </Link>
        </section>
      </main>
    </div>
  )
}
