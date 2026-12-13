
"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "es" | "en";

const translations = {
  es: {
  nav: {
  home: "Inicio",
  about: "Nosotros",
  approach: "Metodología",
  services: "Servicios",
  solutions: "Soluciones",
  contact: "Contacto",
  button: "Hablemos →",
  cta: "Solicitar información →",
},

    hero: {
      label: "SOFTWARE · IA · AUTOMATIZACIÓN",
      title: "Ingeniería de",
      highlight: "Inteligencia.",
      description:
        "Desarrollamos soluciones digitales inteligentes mediante ingeniería de software, automatización e inteligencia artificial. Creamos tecnología que impulsa el crecimiento de las empresas.",
      servicesButton: "Explorar servicios →",
      contactButton: "Contáctanos",
    },
    capabilities: [
      "Ingeniería de software",
      "Automatización inteligente",
      "Inteligencia de negocios",
      "Innovación digital",
    ],
    about: {
      label: "QUIÉNES SOMOS",
      title: "Tecnología con",
      highlight: "propósito.",
      description:
        "VALTRIXIA es una empresa tecnológica enfocada en desarrollar soluciones digitales que ayudan a las organizaciones a evolucionar. Combinamos ingeniería de software, automatización, inteligencia de datos y tecnologías emergentes para transformar ideas en soluciones funcionales.",
    },

    approach: {
  label: "NUESTRA METODOLOGÍA",
  title: "De la idea a la",
  highlight: "solución.",
  description:
    "Aplicamos un proceso estructurado para convertir necesidades empresariales en soluciones tecnológicas funcionales.",
  steps: [
    {
      title: "Discover",
      description:
        "Analizamos los objetivos, necesidades y desafíos de cada negocio.",
    },
    {
      title: "Design",
      description:
        "Definimos la arquitectura, el diseño y la estrategia tecnológica.",
    },
    {
      title: "Develop",
      description:
        "Desarrollamos, integramos y probamos soluciones a medida.",
    },
    {
      title: "Deliver",
      description:
        "Implementamos la solución y acompañamos su evolución.",
    },
  ],
},
solutions: {
  label: "A QUIÉN AYUDAMOS",
  title: "Technology for",
  highlight: "every business.",
  description:
    "Adaptamos nuestras soluciones tecnológicas a las necesidades y objetivos de cada organización.",
  audiences: [
    {
      title: "Startups",
      description:
        "Desarrollo de productos digitales, MVP, aplicaciones y soluciones escalables para nuevos negocios.",
      number: "01",
    },
    {
      title: "Small & Medium Businesses",
      description:
        "Automatización, inteligencia de negocios y digitalización de procesos para impulsar el crecimiento.",
      number: "02",
    },
    {
      title: "Enterprise",
      description:
        "Desarrollo de software empresarial, integraciones tecnológicas y soluciones de mayor complejidad.",
      number: "03",
    },
  ],
},
    
services: {
  label: "LO QUE HACEMOS",
  title: "Nuestros servicios",
  highlight: "tecnológicos.",
  description:
    "Soluciones tecnológicas integrales diseñadas para optimizar procesos, impulsar empresas y generar valor digital.",
  cta: "Solicitar información →",
  items: [
    {
      title: "RPA y Automatización",
      href: "/services/rpa",
      description:
        "Automatizamos procesos empresariales para reducir tareas manuales, optimizar recursos y mejorar la eficiencia operativa.",
      tags: ["UiPath", "Power Automate", "Automatización"],
    },
    {
      title: "Inteligencia de Negocios",
      href: "/services/data-bi",
      description:
        "Transformamos datos en información estratégica mediante dashboards, indicadores y soluciones de analítica empresarial.",
      tags: ["Power BI", "Analítica de datos", "Reportes"],
    },
    {
      title: "Desarrollo Web",
      href: "/services/web",
      description:
        "Diseñamos y desarrollamos sitios web modernos, rápidos, adaptables y enfocados en la experiencia del usuario.",
      tags: ["React", "Next.js", "TypeScript"],
    },
    {
      title: "Desarrollo Full Stack",
      href: "/services/software",
      description:
        "Construimos aplicaciones web completas con interfaces dinámicas, servicios backend e integración de bases de datos.",
      tags: ["Frontend", "Backend", "APIs"],
    },
    {
      title: "Inteligencia Artificial",
      href: "/services/ai",
      description:
        "Integramos inteligencia artificial y soluciones inteligentes para impulsar la innovación y la transformación digital.",
      tags: ["IA", "Soluciones inteligentes", "Integración"],
    },
    {
      title: "Consultoría Tecnológica",
      href: "/services/consulting",
      description:
        "Acompañamos a las empresas en la selección e implementación de tecnologías para resolver desafíos de negocio.",
      tags: ["Estrategia digital", "Arquitectura", "Innovación"],
    },
  ],
},

    contact: {
      label: "CONSTRUYAMOS ALGO EXTRAORDINARIO",
      title: "¿Listo para transformar tu negocio?",
      description:
        "Conversemos sobre tu próximo proyecto tecnológico y descubramos cómo convertir tus ideas en soluciones inteligentes.",
      button: "Contáctanos →",
    },
    footer: {
      tagline: "Ingeniería de Inteligencia.",
      rights: "Todos los derechos reservados.",
    },
  },

  en: {
    nav: {
    home: "Home",
    about: "About us",
    approach: "Our approach",
    services: "Services",
    solutions: "Solutions",
    contact: "Contact",
    button: "Let's talk →",
    cta: "Request information →",
},
    hero: {
      label: "SOFTWARE · AI · AUTOMATION",
      title: "Engineering",
      highlight: "Intelligence.",
      description:
        "We develop intelligent digital solutions through software engineering, automation and artificial intelligence. We build technology that drives business growth.",
      servicesButton: "Explore services →",
      contactButton: "Contact us",
    },
    
    capabilities: [
      "Software Engineering",
      "Intelligent Automation",
      "Business Intelligence",
      "Digital Innovation",
    ],
    about: {
      label: "WHO WE ARE",
      title: "Technology with",
      highlight: "purpose.",
      description:
        "VALTRIXIA is a technology company focused on developing digital solutions that help organizations evolve. We combine software engineering, automation, data intelligence and emerging technologies to turn ideas into functional solutions.",
    },
   

    approach: {
  label: "OUR METHODOLOGY",
  title: "From idea to",
  highlight: "solution.",
  description:
    "We follow a structured process to turn business needs into functional technology solutions.",
  steps: [
    {
      title: "Discover",
      description:
        "We analyze business goals, needs and challenges.",
    },
    {
      title: "Design",
      description:
        "We define the architecture, design and technology strategy.",
    },
    {
      title: "Develop",
      description:
        "We build, integrate and test custom solutions.",
    },
    {
      title: "Deliver",
      description:
        "We implement the solution and support its evolution.",
    },
  ],
},
solutions: {
  label: "WHO WE HELP",
  title: "Technology for",
  highlight: "every business.",
  description:
    "We adapt our technology solutions to the needs and goals of every organization.",
  audiences: [
    {
      title: "Startups",
      description:
        "Digital products, MVPs, applications and scalable solutions for emerging businesses.",
      number: "01",
    },
    {
      title: "Small & Medium Businesses",
      description:
        "Automation, business intelligence and process digitalization to drive growth.",
      number: "02",
    },
    {
      title: "Enterprise",
      description:
        "Enterprise software development, technology integrations and complex solutions.",
      number: "03",
    },
  ],
},
    
services: {
  label: "WHAT WE DO",
  title: "Our technology",
  highlight: "services.",
  description:
    "Technology solutions designed to optimize processes, empower businesses and create digital value.",
  cta: "Request information →",
  items: [
    {
      title: "RPA & Automation",
      href: "/services/rpa",
      description:
        "We automate business processes to reduce manual tasks and improve operational efficiency.",
      tags: ["UiPath", "Power Automate", "Automation"],
    },
    {
      title: "Business Intelligence",
      href: "/services/data-bi",
      description:
        "We transform data into strategic information through dashboards, indicators and business analytics.",
      tags: ["Power BI", "Data Analytics", "Reports"],
    },
    {
      title: "Web Development",
      href: "/services/web",
      description:
        "We design and develop modern, fast and responsive websites focused on user experience.",
      tags: ["React", "Next.js", "TypeScript"],
    },
    {
      title: "Full Stack Development",
      href: "/services/software",
      description:
        "We build complete web applications with dynamic interfaces, backend services and database integration.",
      tags: ["Frontend", "Backend", "APIs"],
    },
    {
      title: "Artificial Intelligence",
      href: "/services/ai",
      description:
        "We integrate artificial intelligence and intelligent solutions to drive innovation and digital transformation.",
      tags: ["AI", "Intelligent Solutions", "Integration"],
    },
    {
      title: "Technology Consulting",
      href: "/services/consulting",
      description:
        "We help businesses select and implement technologies to solve business challenges.",
      tags: ["Digital Strategy", "Architecture", "Innovation"],
    },
  ],
},

    contact: {
      label: "LET'S BUILD SOMETHING GREAT",
      title: "Ready to transform your business?",
      description:
        "Let's talk about your next technology project and explore how we can turn your ideas into intelligent solutions.",
      button: "Get in touch →",
    },
    footer: {
      tagline: "Engineering Intelligence.",
      rights: "All rights reserved.",
    },
  },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("es");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);



  const t = translations[language];

  return (
    <main className="min-h-screen bg-[#080D19] text-white selection:bg-violet-500 selection:text-white">

      
{/* NAVBAR */}
<header className="sticky top-0 z-50 border-b border-white/10 bg-[#080D19]/95 backdrop-blur-xl">
  <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

    <a
      href="#home"
      onClick={() => setMobileMenuOpen(false)}
      className="flex items-center gap-3"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-violet-600 text-xl font-bold">
        V
      </div>
      <span className="text-xl font-bold tracking-[0.15em]">
        VALTRIXIA
      </span>
    </a>

    {/* MENÚ ESCRITORIO */}
    <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
      <a href="#home" className="transition hover:text-violet-400">
        {t.nav.home}
      </a>
      <a href="#about" className="transition hover:text-violet-400">
        {t.nav.about}
      </a>
      <a href="#approach" className="transition hover:text-violet-400">
        {t.nav.approach}
      </a>
      <a href="#services" className="transition hover:text-violet-400">
        {t.nav.services}
      </a>
      <a href="#solutions" className="transition hover:text-violet-400">
        {t.nav.solutions}
      </a>
      <a href="#contact" className="transition hover:text-violet-400">
        {t.nav.contact}
      </a>
    </div>

    {/* IDIOMA Y BOTONES */}
    <div className="flex items-center gap-3">

      <div className="flex items-center rounded-lg border border-white/10 bg-white/5 p-1">
        <button
          onClick={() => setLanguage("es")}
          aria-label="Cambiar a español"
          aria-pressed={language === "es"}
          className={`rounded-md px-3 py-2 text-xs font-bold transition ${
            language === "es"
              ? "bg-violet-600 text-white"
              : "text-gray-400 hover:text-white"
          }`}
        >
          ES
        </button>

        <button
          onClick={() => setLanguage("en")}
          aria-label="Switch to English"
          aria-pressed={language === "en"}
          className={`rounded-md px-3 py-2 text-xs font-bold transition ${
            language === "en"
              ? "bg-violet-600 text-white"
              : "text-gray-400 hover:text-white"
          }`}
        >
          EN
        </button>
      </div>

      <a
        href="#contact"
        className="hidden rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#080D19] transition hover:bg-violet-200 sm:block"
      >
        {t.nav.button}
      </a>

      {/* BOTÓN MENÚ MÓVIL */}
      <button
        type="button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={mobileMenuOpen}
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-2xl text-white transition hover:border-violet-400 md:hidden"
      >
        {mobileMenuOpen ? "×" : "☰"}
      </button>
    </div>
  </nav>

  {/* MENÚ DESPLEGABLE MÓVIL */}
  {mobileMenuOpen && (
    <div className="border-t border-white/10 bg-[#080D19] px-6 py-5 md:hidden">
      <div className="flex flex-col gap-5 text-sm text-gray-300">

        <a href="#home" onClick={() => setMobileMenuOpen(false)} className="transition hover:text-violet-400">
          {t.nav.home}
        </a>

        <a href="#about" onClick={() => setMobileMenuOpen(false)} className="transition hover:text-violet-400">
          {t.nav.about}
        </a>

        <a href="#approach" onClick={() => setMobileMenuOpen(false)} className="transition hover:text-violet-400">
          {t.nav.approach}
        </a>

        <a href="#services" onClick={() => setMobileMenuOpen(false)} className="transition hover:text-violet-400">
          {t.nav.services}
        </a>

        <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="transition hover:text-violet-400">
          {t.nav.solutions}
        </a>

        <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="transition hover:text-violet-400">
          {t.nav.contact}
        </a>

        <a
          href="#contact"
          onClick={() => setMobileMenuOpen(false)}
          className="mt-2 rounded-lg bg-violet-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-violet-700"
        >
          {t.nav.button}
        </a>

      </div>
    </div>
  )}
</header>


      {/* HERO */}
      <section id="home" className="relative overflow-hidden px-6 py-28 md:py-40">

        <div className="pointer-events-none absolute -right-40 -top-40 size-137.5 rounded-full bg-violet-700/20 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-violet-400" />
            <span className="text-xs font-medium tracking-[0.2em] text-violet-200">
              {t.hero.label}
            </span>
          </div>

          <h1 className="max-w-5xl text-5xl font-bold leading-[1.1] tracking-tight md:text-7xl lg:text-8xl">
            {t.hero.title}
            <span className="block bg-linear-to-br from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              {t.hero.highlight}
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400 md:text-xl">
            {t.hero.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#services"
              className="rounded-lg bg-linear-to-br from-blue-600 to-violet-600 px-7 py-4 font-semibold transition hover:scale-105"
            >
              {t.hero.servicesButton}
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-white/20 px-7 py-4 font-semibold transition hover:border-violet-400 hover:bg-white/5"
            >
              {t.hero.contactButton}
            </a>
          </div>

          <div className="mt-24 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 md:grid-cols-4">
            {t.capabilities.map((item) => (
              <div key={item}>
                <p className="text-sm font-medium text-gray-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-y border-white/10 bg-[#0D1423] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
              {t.about.label}
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              {t.about.title}
              <span className="text-violet-400"> {t.about.highlight}</span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-gray-400">
              {t.about.description}
            </p>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="border-y border-white/10 bg-[#0D1423] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
              {t.approach.label}
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              {t.approach.title}
              <span className="text-violet-400"> {t.approach.highlight}</span>
            </h2>

            <p className="mt-6 leading-7 text-gray-400">
              {t.approach.description}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {t.approach.steps.map((step, index) => (
              <article
                key={step.title}
                className="border-t border-white/15 pt-6 transition hover:border-violet-400"
              >
                <span className="text-sm font-bold text-violet-400">
                  0{index + 1}
                </span>

                <h3 className="mt-6 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      
{/* SERVICES */}
<section id="services" className="px-6 py-28">
  <div className="mx-auto max-w-7xl">

    <div className="mb-16 max-w-2xl">
      <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
        {t.services.label}
      </p>

      <h2 className="text-4xl font-bold md:text-5xl">
        {t.services.title}
        <span className="text-violet-400">
          {" "}{t.services.highlight}
        </span>
      </h2>

      <p className="mt-6 leading-7 text-gray-400">
        {t.services.description}
      </p>
    </div>

    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {t.services.items.map((service, index) => (
        <article
          key={service.href}
          className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#101827] p-8 transition duration-300 hover:-translate-y-2 hover:border-violet-500/60 hover:bg-[#151F33]"
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="text-sm font-semibold text-violet-400">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="text-2xl text-violet-400 transition group-hover:translate-x-2">
              ↗
            </span>
          </div>

          <h3 className="mb-4 text-xl font-bold">
            {service.title}
          </h3>
          <Link
          href={service.href}
          className="mt-8 inline-flex items-center text-sm font-semibold text-violet-400 transition hover:text-violet-300"
        >
          {t.services.cta}
        </Link>

          <p className="min-h-24 flex-1 text-sm leading-7 text-gray-400">
            {service.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            href={service.href}
            className="mt-8 inline-flex items-center text-sm font-semibold text-violet-400 transition hover:text-violet-300"
          >
            {t.services.cta}
          </Link>
        </article>
      ))}
    </div>
  </div>
</section>


      {/* SOLUTIONS */}
      <section id="solutions" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
              {t.solutions.label}
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              {t.solutions.title}
              <span className="text-violet-400"> {t.solutions.highlight}</span>
            </h2>

            <p className="mt-6 leading-7 text-gray-400">
              {t.solutions.description}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {t.solutions.audiences.map((audience) => (
              <a
                key={audience.number}
                href="#contact"
                className="group rounded-2xl border border-white/10 bg-[#101827] p-8 transition duration-300 hover:-translate-y-1 hover:border-violet-500/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-violet-400">
                    {audience.number}
                  </span>
                  <span className="text-xl text-violet-400 transition group-hover:translate-x-2">
                    ↗
                  </span>
                </div>

                <h3 className="mt-10 text-xl font-bold">
                  {audience.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {audience.description}
                </p>

                <p className="mt-8 text-sm font-semibold text-violet-400">
                  {language === "es" ? "Hablemos de tu proyecto →" : "Let's discuss your project →"}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      
{/* CONTACT */}
<section id="contact" className="px-6 py-24">
  <div className="mx-auto max-w-7xl rounded-3xl border border-violet-400/20 bg-linear-to-br from-[#171B36] to-[#101827] px-8 py-16 text-center md:px-20">

    <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-violet-400">
      {t.contact.label}
    </p>

    <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-6xl">
      {t.contact.title}
    </h2>

    <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-400">
      {t.contact.description}
    </p>

    <div className="mt-10 flex flex-wrap justify-center gap-4">
      <a
        href="https://wa.me/573154171246?text=Hola%2C%20estoy%20interesado%20en%20conocer%20los%20servicios%20de%20VALTRIXIA."
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700"
      >
        Contactar por WhatsApp →
      </a>

      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=valtrixia.tech%40gmail.com&su=Consulta%20de%20servicios%20-%20VALTRIXIA"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-8 py-4 font-semibold text-white transition hover:border-violet-400 hover:text-violet-300"
      >
        Escribir por correo →
      </a>
    </div>

  </div>
</section>


      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">

          <div>
            <p className="text-lg font-bold tracking-[0.15em]">
              VALTRIXIA
            </p>
            <p className="mt-2 text-xs text-gray-500">
              {t.footer.tagline}
            </p>
          </div>

          <p className="text-sm text-gray-500">
            © 2026 VALTRIXIA. {t.footer.rights}
          </p>
        </div>
      </footer>

    </main>
  );
}
