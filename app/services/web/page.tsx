
import Link from "next/link";

const solutions = [
  {
    number: "01",
    title: "Sitios web corporativos",
    description:
      "Creamos sitios web profesionales que fortalecen la presencia digital de tu empresa y comunican el valor de tu marca.",
    tags: ["Diseño responsive", "SEO", "Experiencia de usuario"],
  },
  {
    number: "02",
    title: "Landing pages",
    description:
      "Diseñamos páginas enfocadas en conversión para presentar productos, servicios y campañas comerciales.",
    tags: ["Conversión", "Diseño estratégico", "Optimización"],
  },
  {
    number: "03",
    title: "Aplicaciones web",
    description:
      "Desarrollamos plataformas web dinámicas e interactivas adaptadas a las necesidades de cada negocio.",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    number: "04",
    title: "Modernización web",
    description:
      "Actualizamos sitios y plataformas existentes para mejorar su rendimiento, diseño, seguridad y mantenimiento.",
    tags: ["Optimización", "Actualización", "Escalabilidad"],
  },
];

const technologies = [
  {
    name: "React",
    description: "Interfaces dinámicas",
  },
  {
    name: "Next.js",
    description: "Aplicaciones web modernas",
  },
  {
    name: "Angular",
    description: "Desarrollo estructurado",
  },
  {
    name: "TypeScript",
    description: "Código robusto",
  },
  {
    name: "JavaScript",
    description: "Experiencias interactivas",
  },
  {
    name: "Tailwind CSS",
    description: "Diseño adaptable",
  },
  {
    name: "Node.js",
    description: "Servicios backend",
  },
  {
    name: "APIs",
    description: "Integración de sistemas",
  },
];

const benefits = [
  {
    number: "01",
    title: "Diseño adaptable",
    description:
      "Experiencias optimizadas para computadores, tablets y dispositivos móviles.",
  },
  {
    number: "02",
    title: "Rendimiento",
    description:
      "Desarrollo enfocado en velocidad, eficiencia y una navegación fluida.",
  },
  {
    number: "03",
    title: "Escalabilidad",
    description:
      "Arquitecturas preparadas para evolucionar junto con las necesidades del negocio.",
  },
  {
    number: "04",
    title: "Integraciones",
    description:
      "Conectamos aplicaciones, servicios externos, APIs y bases de datos.",
  },
];

const process = [
  {
    number: "01",
    title: "Descubrimiento",
    description:
      "Entendemos los objetivos, necesidades y alcance de tu proyecto.",
  },
  {
    number: "02",
    title: "Diseño",
    description:
      "Definimos la estructura, experiencia de usuario y propuesta visual.",
  },
  {
    number: "03",
    title: "Desarrollo",
    description:
      "Construimos la solución utilizando tecnologías modernas.",
  },
  {
    number: "04",
    title: "Lanzamiento",
    description:
      "Validamos el funcionamiento y preparamos la publicación del proyecto.",
  },
];

export default function WebDevelopmentPage() {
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
            <Link href="/" className="transition hover:text-violet-400">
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
              DESARROLLO WEB
            </p>

            <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Experiencias digitales
              <span className="block text-violet-400">
                que impulsan negocios.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              Diseñamos y desarrollamos sitios web y aplicaciones modernas,
              combinando tecnología, rendimiento y experiencias digitales
              pensadas para las necesidades de cada empresa.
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
              <span>✦ Diseño moderno</span>
              <span>✦ Tecnología actual</span>
              <span>✦ Soluciones escalables</span>
            </div>
          </div>

          {/* VISUAL */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-violet-600/20 blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#101827] p-5 shadow-2xl shadow-violet-950/30 md:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>

                <span className="text-xs tracking-widest text-gray-500">
                  DIGITAL EXPERIENCE
                </span>
              </div>

              <div className="py-12">
                <div className="mb-4 h-2 w-20 rounded-full bg-violet-500" />

                <h2 className="text-3xl font-bold leading-tight md:text-4xl">
                  Build something
                  <span className="block text-violet-400">
                    extraordinary.
                  </span>
                </h2>

                <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
                  Technology, creativity and strategy working together
                  to transform ideas into digital experiences.
                </p>

                <div className="mt-9 flex items-center gap-3">
                  <div className="h-10 w-28 rounded-full bg-violet-600" />
                  <div className="h-10 w-28 rounded-full border border-white/20" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                {["Design", "Develop", "Launch"].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-white/5 p-3 text-center text-xs text-gray-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 rounded-2xl border border-violet-500/30 bg-[#15152B] px-5 py-4 shadow-xl md:-left-10">
              <p className="text-xs text-gray-400">Technology</p>
              <p className="mt-1 font-semibold text-violet-300">
                Built for the future.
              </p>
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
              Soluciones web
              <span className="text-violet-400"> a tu medida.</span>
            </h2>

            <p className="mt-6 leading-7 text-gray-400">
              Desarrollamos experiencias digitales que responden a los
              objetivos de tu negocio, desde una página corporativa hasta
              aplicaciones web completas.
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
              TECNOLOGÍA
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Construimos con
              <span className="text-violet-400"> tecnología moderna.</span>
            </h2>

            <p className="mt-7 max-w-xl leading-8 text-gray-400">
              Seleccionamos herramientas y tecnologías de acuerdo con
              los requerimientos de cada proyecto, buscando soluciones
              eficientes, mantenibles y preparadas para crecer.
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
              VALOR DIGITAL
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Más que una página web.
              <span className="block text-violet-400">
                Una herramienta para crecer.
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
              NUESTRA METODOLOGÍA
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              De la idea
              <span className="text-violet-400"> al lanzamiento.</span>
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
              HAGAMOS REALIDAD TU PROYECTO
            </p>

            <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-6xl">
              Tu próxima experiencia digital
              <span className="text-violet-400"> comienza aquí.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-2xl leading-8 text-gray-400">
              Cuéntanos qué necesitas y exploremos cómo podemos
              convertir tu idea en una solución digital.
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
