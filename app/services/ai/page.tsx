
import Link from "next/link";

const solutions = [
  {
    number: "01",
    title: "Asistentes inteligentes",
    description:
      "Integramos asistentes basados en inteligencia artificial para facilitar la consulta de información, apoyar tareas y mejorar la interacción con usuarios.",
    tags: ["Asistentes IA", "Chatbots", "Procesamiento de lenguaje"],
  },
  {
    number: "02",
    title: "Integración de inteligencia artificial",
    description:
      "Incorporamos capacidades de IA en aplicaciones y plataformas empresariales mediante servicios y APIs, adaptados a las necesidades de cada organización.",
    tags: ["APIs de IA", "Integraciones", "Aplicaciones"],
  },
  {
    number: "03",
    title: "Automatización inteligente",
    description:
      "Combinamos automatización e inteligencia artificial para optimizar procesos que requieren análisis de información y tareas repetitivas.",
    tags: ["RPA", "IA", "Automatización"],
  },
  {
    number: "04",
    title: "Procesamiento inteligente de información",
    description:
      "Desarrollamos soluciones para clasificar, interpretar y extraer información de documentos y diferentes fuentes de datos.",
    tags: ["Procesamiento de datos", "Documentos", "Análisis"],
  },
];

const technologies = [
  {
    name: "Python",
    description: "Desarrollo e integración",
  },
  {
    name: "APIs de IA",
    description: "Servicios inteligentes",
  },
  {
    name: "Node.js",
    description: "Servicios backend",
  },
  {
    name: "JavaScript",
    description: "Integraciones web",
  },
  {
    name: "TypeScript",
    description: "Aplicaciones robustas",
  },
  {
    name: "REST APIs",
    description: "Conexión de sistemas",
  },
  {
    name: "UiPath",
    description: "Automatización RPA",
  },
  {
    name: "Power Automate",
    description: "Flujos de trabajo",
  },
];

const benefits = [
  {
    number: "01",
    title: "Mayor productividad",
    description:
      "Reduce tareas repetitivas y facilita el trabajo de los equipos mediante herramientas inteligentes.",
  },
  {
    number: "02",
    title: "Procesos más eficientes",
    description:
      "Optimiza actividades empresariales mediante la combinación de automatización e inteligencia artificial.",
  },
  {
    number: "03",
    title: "Mejor acceso a la información",
    description:
      "Facilita la consulta, clasificación y procesamiento de información empresarial.",
  },
  {
    number: "04",
    title: "Soluciones escalables",
    description:
      "Integra capacidades inteligentes que pueden evolucionar junto con las necesidades del negocio.",
  },
];

const process = [
  {
    number: "01",
    title: "Identificación",
    description:
      "Analizamos los procesos y detectamos oportunidades donde la IA puede generar valor.",
  },
  {
    number: "02",
    title: "Diseño",
    description:
      "Definimos la solución, sus funcionalidades y las tecnologías necesarias.",
  },
  {
    number: "03",
    title: "Integración",
    description:
      "Conectamos los servicios de IA con las aplicaciones y sistemas empresariales.",
  },
  {
    number: "04",
    title: "Implementación",
    description:
      "Validamos el funcionamiento y preparamos la solución para su utilización.",
  },
];

export default function ArtificialIntelligencePage() {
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
              ARTIFICIAL INTELLIGENCE
            </p>

            <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Inteligencia artificial
              <span className="block text-violet-400">
                que impulsa tu negocio.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              Integramos soluciones inteligentes en los procesos
              empresariales para optimizar operaciones, facilitar
              tareas y transformar la manera de trabajar.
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
              <span>✦ IA aplicada</span>
              <span>✦ Integración tecnológica</span>
              <span>✦ Automatización inteligente</span>
            </div>
          </div>

          {/* AI VISUAL */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-violet-600/20 blur-[100px]" />

            <div className="relative rounded-3xl border border-white/10 bg-[#101827] p-7 shadow-2xl shadow-violet-950/30 md:p-10">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="font-semibold">
                    Intelligent Systems
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    AI Integration Environment
                  </p>
                </div>

                <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-xs text-violet-300">
                  AI SYSTEM
                </span>
              </div>

              <div className="flex flex-col items-center py-12">
                <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-violet-400/40 bg-violet-500/10 shadow-[0_0_70px_rgba(139,92,246,0.18)]">
                  <div className="absolute inset-3 rounded-full border border-violet-400/30" />
                  <div className="absolute inset-7 rounded-full border border-violet-400/30" />

                  <span className="text-4xl font-bold text-violet-300">
                    AI
                  </span>
                </div>

                <h2 className="mt-9 text-xl font-bold">
                  Intelligent Integration
                </h2>

                <p className="mt-3 max-w-xs text-center text-sm leading-6 text-gray-400">
                  Connecting technology, information and business processes.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
                {["Analyze", "Integrate", "Optimize"].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/5 bg-white/5 p-3 text-center text-xs text-gray-300"
                  >
                    {item}
                  </div>
                ))}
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
              Inteligencia aplicada
              <span className="text-violet-400"> a tus procesos.</span>
            </h2>

            <p className="mt-6 leading-7 text-gray-400">
              Integramos capacidades de inteligencia artificial
              para responder a desafíos reales de las organizaciones.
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
              TECNOLOGÍA E INNOVACIÓN
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Conectamos
              <span className="text-violet-400">
                {" "}inteligencia y tecnología.
              </span>
            </h2>

            <p className="mt-7 max-w-xl leading-8 text-gray-400">
              Seleccionamos herramientas y servicios de acuerdo con
              los objetivos de cada proyecto, facilitando la integración
              de inteligencia artificial con aplicaciones y procesos
              empresariales.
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
              Tecnología inteligente.
              <span className="block text-violet-400">
                Resultados reales.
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
              De la oportunidad
              <span className="text-violet-400">
                {" "}a la solución inteligente.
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
              IMPULSA TU EMPRESA
            </p>

            <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-6xl">
              El siguiente paso de tu negocio
              <span className="text-violet-400">
                {" "}puede ser inteligente.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl leading-8 text-gray-400">
              Cuéntanos qué proceso deseas optimizar y exploremos
              cómo integrar inteligencia artificial en tu organización.
            </p>

            <Link
              href="/#contact"
              className="mt-10 inline-flex rounded-full bg-violet-600 px-8 py-4 text-sm font-semibold transition hover:bg-violet-500"
            >
              Hablemos de tu proyecto →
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
