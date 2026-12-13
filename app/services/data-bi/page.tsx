
import Link from "next/link";

const solutions = [
  {
    number: "01",
    title: "Dashboards empresariales",
    description:
      "Diseñamos tableros interactivos que centralizan la información y permiten monitorear el desempeño de tu negocio en tiempo real, según la disponibilidad y actualización de los datos.",
    tags: ["Power BI", "Dashboards", "Visualización"],
  },
  {
    number: "02",
    title: "Indicadores y KPI",
    description:
      "Definimos e implementamos indicadores clave para medir resultados, identificar tendencias y hacer seguimiento a los objetivos empresariales.",
    tags: ["KPI", "DAX", "Indicadores"],
  },
  {
    number: "03",
    title: "Análisis y transformación de datos",
    description:
      "Integramos, limpiamos y transformamos información de diferentes fuentes para convertir datos dispersos en información útil para el negocio.",
    tags: ["Power Query", "SQL", "Integración"],
  },
  {
    number: "04",
    title: "Reportes automatizados",
    description:
      "Desarrollamos reportes y procesos de actualización que reducen tareas manuales y facilitan el acceso oportuno a la información.",
    tags: ["Power BI", "SQL", "Automatización"],
  },
];

const technologies = [
  {
    name: "Power BI",
    description: "Visualización y analítica",
  },
  {
    name: "DAX",
    description: "Medidas y cálculos",
  },
  {
    name: "Power Query",
    description: "Preparación de datos",
  },
  {
    name: "SQL Server",
    description: "Gestión de información",
  },
  {
    name: "Oracle",
    description: "Integración de datos",
  },
  {
    name: "Excel",
    description: "Análisis y reportes",
  },
  {
    name: "Power BI Report Builder",
    description: "Reportes paginados",
  },
  {
    name: "ETL",
    description: "Procesamiento de datos",
  },
];

const benefits = [
  {
    number: "01",
    title: "Decisiones basadas en datos",
    description:
      "Accede a información organizada para tomar decisiones con mayor contexto y confianza.",
  },
  {
    number: "02",
    title: "Visibilidad del negocio",
    description:
      "Centraliza indicadores y resultados para comprender el comportamiento de tus procesos.",
  },
  {
    number: "03",
    title: "Menos tareas manuales",
    description:
      "Optimiza la preparación y distribución de reportes mediante procesos automatizados.",
  },
  {
    number: "04",
    title: "Información integrada",
    description:
      "Conecta distintas fuentes de información en una visión unificada del negocio.",
  },
];

const process = [
  {
    number: "01",
    title: "Conexión",
    description:
      "Identificamos las fuentes de información y conectamos los datos necesarios.",
  },
  {
    number: "02",
    title: "Transformación",
    description:
      "Limpiamos, organizamos y preparamos los datos para su análisis.",
  },
  {
    number: "03",
    title: "Modelado",
    description:
      "Construimos modelos de datos y medidas para obtener indicadores confiables.",
  },
  {
    number: "04",
    title: "Visualización",
    description:
      "Diseñamos dashboards y reportes para facilitar el análisis y seguimiento.",
  },
];

export default function BusinessIntelligencePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080D19] text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080D19]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-2xl font-bold tracking-[0.18em]"
          >
            VALTRIXIA
            <span className="text-violet-400">.</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <Link
              href="/"
              className="transition hover:text-violet-400"
            >
              Inicio
            </Link>

            <Link
              href="/#services"
              className="transition hover:text-violet-400"
            >
              Servicios
            </Link>

            <Link
              href="/#about"
              className="transition hover:text-violet-400"
            >
              Nosotros
            </Link>

            <Link
              href="/#contact"
              className="rounded-full bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-500"
            >
              Contactar
            </Link>
          </nav>

          <Link
            href="/#contact"
            className="rounded-full border border-violet-500/50 px-4 py-2 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/10 md:hidden"
          >
            Contactar
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative px-6 py-28 md:py-36">
        <div className="pointer-events-none absolute -right-40 top-0 size-125 rounded-full bg-violet-600/15 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-7 text-sm font-semibold tracking-[0.3em] text-violet-400">
              BUSINESS INTELLIGENCE
            </p>

            <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Convertimos datos en
              <span className="block text-violet-400">
                decisiones inteligentes.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              Transformamos información empresarial en conocimiento
              estratégico mediante dashboards, indicadores y soluciones
              de analítica que ayudan a comprender y optimizar tu negocio.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/#contact"
                className="rounded-full bg-violet-600 px-7 py-4 text-sm font-semibold transition hover:bg-violet-500"
              >
                Solicitar cotización →
              </Link>

              <Link
                href="#solutions"
                className="rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-gray-300 transition hover:border-violet-400 hover:text-white"
              >
                Explorar soluciones
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 text-sm text-gray-400">
              <span>✦ Analítica empresarial</span>
              <span>✦ Dashboards interactivos</span>
              <span>✦ Datos estratégicos</span>
            </div>
          </div>

          {/* DASHBOARD VISUAL */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-violet-600/20 blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#101827] p-6 shadow-2xl shadow-violet-950/30 md:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="text-sm font-semibold">
                    Business Overview
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Analytics Dashboard
                  </p>
                </div>

                <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-xs text-violet-300">
                  ANALYTICS
                </span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  { label: "Revenue", value: "KPIs" },
                  { label: "Performance", value: "Metrics" },
                  { label: "Operations", value: "Insights" },
                  { label: "Growth", value: "Trends" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/5 bg-white/5 p-4"
                  >
                    <p className="text-xs text-gray-500">
                      {item.label}
                    </p>
                    <p className="mt-2 text-xl font-bold text-violet-300">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-white/5 bg-white/5 p-5">
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-sm font-semibold">
                    Data Performance
                  </p>
                  <span className="text-xs text-gray-500">
                    Visualization
                  </span>
                </div>

                <div className="flex h-36 items-end gap-3">
                  {[38, 62, 48, 82, 58, 94, 72, 100, 78, 88, 65, 96].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t-md bg-linear-to-t from-violet-700 to-violet-400 opacity-90 transition hover:opacity-100"
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>

                <div className="mt-4 flex justify-between text-[10px] text-gray-500">
                  <span>DATA 01</span>
                  <span>DATA 06</span>
                  <span>DATA 12</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-4">
                <span className="text-xs text-gray-400">
                  Data-driven decisions
                </span>
                <span className="text-xs font-semibold text-violet-300">
                  POWERED BY ANALYTICS
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section
        id="solutions"
        className="border-y border-white/5 bg-[#0C1321] px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
              NUESTROS SERVICIOS
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Información que genera
              <span className="text-violet-400"> valor.</span>
            </h2>

            <p className="mt-6 leading-7 text-gray-400">
              Desarrollamos soluciones de inteligencia de negocios
              adaptadas a los objetivos y necesidades de cada organización.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {solutions.map((solution) => (
              <article
                key={solution.number}
                className="group rounded-2xl border border-white/10 bg-[#101827] p-8 transition duration-300 hover:-translate-y-1 hover:border-violet-500/50"
              >
                <div className="mb-9 flex items-center justify-between">
                  <span className="text-sm font-semibold text-violet-400">
                    {solution.number}
                  </span>

                  <span className="text-2xl text-violet-400 transition group-hover:translate-x-2">
                    ↗
                  </span>
                </div>

                <h3 className="mb-4 text-2xl font-bold">
                  {solution.title}
                </h3>

                <p className="min-h-20 leading-7 text-gray-400">
                  {solution.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {solution.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
              TECNOLOGÍA Y ANALÍTICA
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Tecnología para
              <span className="text-violet-400">
                {" "}entender tus datos.
              </span>
            </h2>

            <p className="mt-7 max-w-xl leading-8 text-gray-400">
              Utilizamos herramientas de análisis, modelado y
              visualización para integrar información y construir
              soluciones de inteligencia de negocios.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {technologies.map((technology) => (
              <div
                key={technology.name}
                className="flex min-h-32 flex-col justify-center rounded-2xl border border-white/10 bg-[#101827] p-4 transition hover:border-violet-500/50 hover:bg-[#151F33]"
              >
                <span className="text-base font-bold text-violet-300">
                  {technology.name}
                </span>

                <span className="mt-2 text-xs leading-5 text-gray-500">
                  {technology.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-white/5 bg-[#0C1321] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
              VALOR PARA TU NEGOCIO
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Tus datos tienen
              <span className="block text-violet-400">
                mucho que contar.
              </span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <article
                key={benefit.number}
                className="rounded-2xl border border-white/10 bg-[#101827] p-7"
              >
                <span className="text-sm font-semibold text-violet-400">
                  {benefit.number}
                </span>

                <h3 className="mb-4 mt-8 text-xl font-bold">
                  {benefit.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
              NUESTRO PROCESO
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              De los datos
              <span className="text-violet-400">
                {" "}al conocimiento.
              </span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {process.map((step) => (
              <div
                key={step.number}
                className="border-t border-violet-500/40 pt-7"
              >
                <span className="text-sm font-semibold text-violet-400">
                  {step.number}
                </span>

                <h3 className="mb-4 mt-6 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-6 pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-violet-500/20 bg-[#11172A] px-8 py-20 text-center md:px-16">
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[100px]" />

          <div className="relative">
            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
              IMPULSA TU NEGOCIO CON DATOS
            </p>

            <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-6xl">
              Convierte información
              <span className="text-violet-400">
                {" "}en oportunidades.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl leading-8 text-gray-400">
              Cuéntanos qué información necesitas analizar y diseñemos
              una solución de inteligencia de negocios para tu empresa.
            </p>

            <Link
              href="/#contact"
              className="mt-10 inline-flex rounded-full bg-violet-600 px-8 py-4 text-sm font-semibold transition hover:bg-violet-500"
            >
              Solicitar asesoría →
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <Link
            href="/"
            className="text-xl font-bold tracking-[0.18em]"
          >
            VALTRIXIA
            <span className="text-violet-400">.</span>
          </Link>

          <p className="text-sm text-gray-500">
            Engineering Intelligence.
          </p>

          <p className="text-xs text-gray-600">
            © 2026 VALTRIXIA. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}
