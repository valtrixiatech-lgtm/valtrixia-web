import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Arquitectura de software",
    description:
      "Diseñamos arquitecturas tecnológicas escalables, seguras y sostenibles, alineadas con las necesidades de tu negocio.",
    tags: ["Arquitectura", "Escalabilidad", "Buenas prácticas"],
  },
  {
    number: "02",
    title: "Integración de sistemas",
    description:
      "Conectamos plataformas, aplicaciones y servicios para facilitar el intercambio de información y optimizar tus procesos.",
    tags: ["APIs", "Integraciones", "Interoperabilidad"],
  },
  {
    number: "03",
    title: "Modernización tecnológica",
    description:
      "Evaluamos y mejoramos tus soluciones actuales para reducir limitaciones técnicas y preparar tu infraestructura para crecer.",
    tags: ["Modernización", "Optimización", "Migraciones"],
  },
  {
    number: "04",
    title: "Asesoría en transformación digital",
    description:
      "Identificamos oportunidades de mejora y definimos estrategias tecnológicas que generen valor y eficiencia.",
    tags: ["Estrategia", "Transformación digital", "Innovación"],
  },
];

const technologies = [
  "Microsoft Azure",
  "Microsoft 365",
  "REST APIs",
  "SQL Server",
  "Oracle",
  "Node.js",
  "Python",
  "Cloud Solutions",
];

const benefits = [
  {
    number: "01",
    title: "Decisiones estratégicas",
    description:
      "Obtén una visión clara de tus necesidades tecnológicas y de las mejores alternativas para resolverlas.",
  },
  {
    number: "02",
    title: "Soluciones escalables",
    description:
      "Construye una base tecnológica preparada para acompañar el crecimiento de tu organización.",
  },
  {
    number: "03",
    title: "Mayor eficiencia",
    description:
      "Optimiza procesos, integra herramientas y aprovecha mejor los recursos tecnológicos existentes.",
  },
];

const process = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Analizamos el contexto, los objetivos y los desafíos tecnológicos de tu organización.",
  },
  {
    number: "02",
    title: "Estrategia",
    description:
      "Definimos alternativas, prioridades y una propuesta de solución acorde con tus necesidades.",
  },
  {
    number: "03",
    title: "Implementación",
    description:
      "Acompañamos la ejecución de las mejoras y soluciones tecnológicas definidas.",
  },
  {
    number: "04",
    title: "Evolución",
    description:
      "Evaluamos resultados y oportunidades para continuar optimizando tu ecosistema tecnológico.",
  },
];

export default function ConsultingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080D19] text-white">
      {/* NAVBAR */}
      <header className="relative z-20 border-b border-white/10 bg-[#080D19]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10">
              <span className="text-xl font-bold text-violet-400">V</span>
            </div>

            <div>
              <p className="text-lg font-bold tracking-[0.18em]">
                VALTRIXIA
              </p>
              <p className="text-[9px] tracking-[0.25em] text-gray-400">
                ENGINEERING INTELLIGENCE
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <Link href="/#about" className="transition hover:text-violet-400">
              Nosotros
            </Link>
            <Link
              href="/#services"
              className="transition hover:text-violet-400"
            >
              Servicios
            </Link>
            <Link
              href="/#solutions"
              className="transition hover:text-violet-400"
            >
              Soluciones
            </Link>
          </nav>

          <Link
            href="/#contact"
            className="rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
          >
            Hablemos
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="pointer-events-none absolute -right-40 top-0 size-125 rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 size-100 rounded-full bg-blue-600/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-medium tracking-wide text-violet-300">
              <span className="size-2 rounded-full bg-violet-400" />
              CONSULTORÍA TECNOLÓGICA
            </div>

            <h1 className="max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Tecnología con
              <span className="block bg-linear-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                visión estratégica.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-gray-400">
              Transformamos desafíos tecnológicos en oportunidades de
              crecimiento. Te ayudamos a tomar mejores decisiones, integrar
              soluciones y construir una infraestructura preparada para el
              futuro.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/#contact"
                className="rounded-full bg-violet-600 px-7 py-4 text-sm font-semibold transition hover:-translate-y-1 hover:bg-violet-500"
              >
                Solicitar asesoría <span className="ml-2">→</span>
              </Link>

              <Link
                href="/#services"
                className="rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-gray-300 transition hover:border-violet-400 hover:text-white"
              >
                Explorar servicios
              </Link>
            </div>
          </div>

          {/* VISUAL */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-0 rounded-3xl bg-violet-600/10 blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#10182A] p-6 shadow-2xl shadow-violet-950/30 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs text-gray-500">VALTRIXIA / ADVISORY</p>
                  <p className="mt-1 font-semibold">Technology strategy</p>
                </div>
                <div className="flex size-11 items-center justify-center rounded-xl bg-violet-500/15 text-xl text-violet-300">
                  ◈
                </div>
              </div>

              <div className="mt-8 space-y-5">
                <div className="rounded-2xl border border-violet-400/20 bg-violet-500/10 p-5">
                  <p className="text-xs tracking-wider text-violet-300">
                    STRATEGIC VISION
                  </p>
                  <p className="mt-3 text-2xl font-semibold">
                    Tecnología alineada con tu negocio.
                  </p>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-4/5 rounded-full bg-linear-to-r from-violet-500 to-blue-400" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 text-gray-500 p-5">
                    <span className="text-2xl text-violet-400">⌘</span>
                    <p className="mt-3 text-sm font-semibold">Integración</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Sistemas conectados
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 text-gray-500 p-5">
                    <span className="text-2xl text-blue-400">◉</span>
                    <p className="mt-3 text-sm font-semibold">Innovación</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Evolución continua
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 text-gray-500 p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">Technology roadmap</p>
                    <span className="text-xs text-violet-300">STRATEGY</span>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2">
                    {["Analyze", "Design", "Build", "Evolve"].map(
                      (step, index) => (
                        <div key={step} className="flex flex-1 flex-col items-center">
                          <div className="flex size-8 items-center justify-center rounded-full border border-violet-400/40 bg-violet-500/15 text-xs text-violet-300">
                            {index + 1}
                          </div>
                          <span className="mt-2 text-[10px] text-gray-400">
                            {step}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-t border-white/10 bg-[#0B1120] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-violet-400">
              WHAT WE DO
            </p>
            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
              Asesoría para construir un ecosistema tecnológico sólido.
            </h2>
            <p className="mt-5 leading-7 text-gray-400">
              Acompañamos a las organizaciones en la evaluación, planificación
              y evolución de sus capacidades tecnológicas.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/5"
              >
                <div className="flex items-start justify-between">
                  <span className="text-sm font-semibold text-violet-400">
                    {service.number}
                  </span>
                  <span className="text-xl text-gray-600 transition group-hover:text-violet-400">
                    ↗
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {service.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-400"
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
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-violet-400">
              TECHNOLOGY ECOSYSTEM
            </p>
            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
              Tecnologías para impulsar tu negocio.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Trabajamos con herramientas y plataformas que permiten diseñar,
              integrar y evolucionar soluciones tecnológicas.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {technologies.map((technology) => (
              <div
                key={technology}
                className="rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-gray-300 transition hover:border-violet-400/40 hover:text-violet-300"
              >
                {technology}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-white/10 bg-[#0B1120] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-violet-400">
                WHY VALTRIXIA
              </p>
              <h2 className="mt-5 text-3xl leading-tight font-bold sm:text-4xl">
                Las decisiones tecnológicas correctas crean nuevas
                posibilidades.
              </h2>
              <p className="mt-6 max-w-xl leading-7 text-gray-400">
                La tecnología debe responder a objetivos reales. Por eso
                conectamos la visión del negocio con soluciones prácticas,
                eficientes y sostenibles.
              </p>

              <Link
                href="/#contact"
                className="mt-9 inline-flex items-center font-semibold text-violet-400 transition hover:text-violet-300"
              >
                Conversemos sobre tu proyecto <span className="ml-2">→</span>
              </Link>
            </div>

            <div className="space-y-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit.number}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <span className="text-sm font-semibold text-violet-400">
                    {benefit.number}
                  </span>
                  <div>
                    <h3 className="font-semibold">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-violet-400">
              OUR APPROACH
            </p>
            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
              De la estrategia a la evolución.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Un proceso estructurado para convertir necesidades en
              oportunidades de mejora.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <div key={step.number} className="relative">
                <p className="text-4xl font-bold text-violet-500/40">
                  {step.number}
                </p>
                <div className="mt-5 h-px w-full bg-linear-to-r from-violet-500/60 to-transparent" />
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-violet-400/20 bg-linear-to-br from-violet-950/80 via-[#15152D] to-[#10182A] px-7 py-16 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-violet-500/20 blur-[100px]" />

          <div className="relative">
            <p className="text-sm font-semibold tracking-[0.2em] text-violet-300">
             LET&apos;S BUILD THE FUTURE
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold sm:text-5xl">
              Tu próximo avance tecnológico comienza con una buena estrategia.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-300">
              Hablemos de tus objetivos y encontremos juntos las oportunidades
              para llevar tu negocio al siguiente nivel.
            </p>

            <Link
              href="/#contact"
              className="mt-9 inline-flex rounded-full bg-violet-600 px-8 py-4 text-sm font-semibold transition hover:-translate-y-1 hover:bg-violet-500"
            >
              Contactar a VALTRIXIA <span className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#070B14]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-9 text-center sm:flex-row sm:text-left lg:px-10">
          <div>
            <p className="font-bold tracking-[0.18em]">VALTRIXIA</p>
            <p className="mt-1 text-xs tracking-wide text-gray-500">
              Engineering Intelligence.
            </p>
          </div>

          <p className="text-xs text-gray-500">
            © 2026 VALTRIXIA. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-sm text-gray-400 transition hover:text-violet-400"
          >
            Volver al inicio ↑
          </Link>
        </div>
      </footer>
    </main>
  );
}