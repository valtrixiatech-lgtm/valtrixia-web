import Link from "next/link";
const solutions = [
  {
    number: "01",
    title: "Automatización de procesos",
    description:
      "Automatizamos tareas repetitivas y procesos empresariales para reducir el trabajo manual y mejorar la eficiencia operativa.",
  },
  {
    number: "02",
    title: "Integración de aplicaciones",
    description:
      "Conectamos plataformas y sistemas para facilitar el intercambio de información y reducir actividades manuales.",
  },
  {
    number: "03",
    title: "Optimización de operaciones",
    description:
      "Identificamos oportunidades de automatización y diseñamos flujos de trabajo más eficientes y controlados.",
  },
];

const technologies = ["UiPath", "Power Automate", "APIs", "Microsoft 365"];

export default function RpaPage() {
  return (
    <main className="min-h-screen bg-[#080D19] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080D19]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-violet-600 text-xl font-bold">
              V
            </div>
            <span className="text-xl font-bold tracking-[0.15em]">
              VALTRIXIA
            </span>
          </Link>
          <Link
  href="/#services"
            className="text-sm text-gray-300 transition hover:text-violet-400"
          >
            ← Volver a servicios
          </Link>
        </nav>
      </header>

      <section className="relative overflow-hidden px-6 py-28 md:py-36">
        <div className="pointer-events-none absolute -right-40 -top-40 size-137.5 rounded-full bg-violet-700/20 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-violet-300">
            AUTOMATIZACIÓN INTELIGENTE
          </span>

          <h1 className="mt-8 max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            RPA y{" "}
            <span className="bg-linear-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Automatización
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            Transformamos procesos empresariales mediante automatización
            inteligente, integración de aplicaciones y soluciones que
            reducen tareas manuales y optimizan operaciones.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/#contact"
              
              className="rounded-lg bg-linear-to-r from-blue-600 to-violet-600 px-7 py-4 font-semibold transition hover:scale-105"
            >
              Solicitar una cotización →
            </Link>

            <a
              href="#solutions"
              className="rounded-lg border border-white/20 px-7 py-4 font-semibold transition hover:border-violet-400"
            >
              Conocer soluciones
            </a>
          </div>
        </div>
      </section>

      <section
        id="solutions"
        className="border-y border-white/10 bg-[#0D1423] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
            NUESTRAS SOLUCIONES
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Automatización para{" "}
            <span className="text-violet-400">trabajar mejor.</span>
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {solutions.map((solution) => (
              <article
                key={solution.number}
                className="rounded-2xl border border-white/10 bg-[#101827] p-8 transition hover:-translate-y-1 hover:border-violet-500/60"
              >
                <span className="text-sm font-bold text-violet-400">
                  {solution.number}
                </span>

                <h3 className="mt-8 text-xl font-bold">
                  {solution.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {solution.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
              TECNOLOGÍA
            </p>

            <h2 className="text-4xl font-bold">
              Herramientas para automatizar procesos.
            </h2>

            <p className="mt-6 leading-7 text-gray-400">
              Seleccionamos las herramientas y tecnologías de acuerdo con
              las necesidades, los sistemas y los objetivos de cada negocio.
            </p>
          </div>

          <div className="flex flex-wrap content-center gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/10 bg-[#101827] px-5 py-4 text-sm font-medium text-gray-200"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl border border-violet-400/20 bg-linear-to-br from-[#171B36] to-[#101827] px-8 py-16 text-center">
          <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
            HAGAMOS MÁS EFICIENTE TU NEGOCIO
          </p>

          <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-5xl">
            ¿Qué proceso te gustaría automatizar?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-400">
            Cuéntanos qué necesita tu empresa y exploremos cómo podemos
            ayudarte con una solución de automatización.
          </p>

          <Link
            href="/#contact"
            
            className="mt-10 inline-flex rounded-lg bg-white px-8 py-4 font-semibold text-[#080D19] transition hover:bg-violet-200"
          >
            Hablemos de tu proyecto →
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <span className="font-bold tracking-[0.15em]">VALTRIXIA</span>
          <Link
            href="/"
            className="text-sm text-gray-400 transition hover:text-violet-400"
          >
            Volver al inicio
          </Link>
        </div>
      </footer>
    </main>
  );
}
