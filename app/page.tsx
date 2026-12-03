import Image from "next/image";
import { faqs, nav, reasons, site, steps, treatments } from "@/lib/site";
import { mapsEmbedUrl, mapsLinkUrl, whatsappUrl } from "@/lib/whatsapp";
import { BookingForm } from "@/components/shared/BookingForm";
import { MobileMenu } from "@/components/shared/MobileMenu";
import {
  ClockIcon,
  PhoneIcon,
  PinIcon,
  PlusIcon,
  TreatmentIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

const btnCoral =
  "inline-flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 font-semibold text-white shadow-lg shadow-coral/25 transition hover:bg-coral-dark";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Treatments />
        <About />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full bg-coral text-white shadow-xl shadow-deep/30 transition hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}

/** Ola decorativa usada como separador entre secciones. */
function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block h-16 w-full md:h-24 ${className}`}
    >
      <path
        fill="currentColor"
        d="M0 64c120 26 240 40 360 32S600 48 720 40s240 0 360 16 240 40 360 32v32H0z"
      />
      <path
        fill="currentColor"
        opacity=".5"
        d="M0 88c160-30 320-34 480-14s320 40 480 26 320-46 480-40v60H0z"
      />
    </svg>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Goldent, inicio">
          <span className="grid size-11 place-items-center rounded-full bg-white/95 shadow">
            <Image src="/img/tooth-mark.png" alt="" width={241} height={208} className="h-6 w-auto" priority />
          </span>
          <span className="font-serif text-2xl text-white">Goldent</span>
        </a>
        <nav className="hidden items-center gap-7 rounded-full bg-white/10 px-7 py-3 backdrop-blur lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-white/90 hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <a href={site.phone.href} className="hidden items-center gap-2 font-semibold text-white lg:flex">
          <PhoneIcon className="size-5" /> {site.phone.display}
        </a>
        <MobileMenu
          classes={{
            button: "rounded-full bg-white/15 p-2.5 text-white backdrop-blur",
            panel:
              "absolute inset-x-4 top-full flex flex-col rounded-3xl bg-white p-5 text-deep shadow-2xl",
            link: "rounded-xl px-4 py-3 font-medium hover:bg-foam",
            extra: "pt-3",
          }}
        >
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${btnCoral} w-full`}>
            Agendar cita
          </a>
        </MobileMenu>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-deep via-ocean to-sea pt-36 text-white"
    >
      {/* Sol */}
      <div
        aria-hidden
        className="absolute top-24 right-[8%] hidden size-40 rounded-full md:block bg-gradient-to-b from-coral/80 to-coral/0 blur-sm md:size-64"
      />
      <div className="relative mx-auto max-w-4xl px-6 pb-16 text-center md:pb-24">
        <p className="inline-block rounded-full border border-white/30 px-4 py-1.5 text-sm">
          Clínica dental en {site.address.district}, {site.address.city}
        </p>
        <h1 className="mt-7 font-serif text-5xl leading-[1.05] md:text-7xl">
          Tu sonrisa, con la frescura <em className="text-coral">del mar</em>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">
          Con más de {site.yearsExperience} años de experiencia, en Goldent creamos la sonrisa perfecta para
          ti. ¡Agenda tu cita y descubre la diferencia!
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={btnCoral}>
            <WhatsAppIcon className="size-5" /> Agendar por WhatsApp
          </a>
          <a
            href="#tratamientos"
            className="inline-flex items-center rounded-full border border-white/40 px-7 py-3.5 font-semibold transition hover:bg-white/10"
          >
            Nuestros tratamientos
          </a>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-white/85">
          <li>✦ +{site.yearsExperience} años de experiencia</li>
          <li>✦ Niños y adultos</li>
          <li>✦ Tratamientos sin dolor</li>
        </ul>
      </div>
      <Wave className="text-sand" />
    </section>
  );
}

function SectionHeading({ kicker, title, light }: { kicker: string; title: string; light?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={`text-sm font-semibold tracking-widest uppercase ${light ? "text-coral" : "text-ocean"}`}>
        {kicker}
      </p>
      <h2 className={`mt-3 font-serif text-4xl md:text-5xl ${light ? "text-white" : "text-deep"}`}>{title}</h2>
    </div>
  );
}

function Treatments() {
  return (
    <section id="tratamientos" className="scroll-mt-10 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading kicker="Tratamientos" title="Cuidamos cada detalle de tu sonrisa" />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t, i) => (
            <article
              key={t.slug}
              className="relative overflow-hidden rounded-[1.75rem] bg-white p-8 shadow-sm ring-1 ring-sand-2 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ocean/10"
            >
              <span
                aria-hidden
                className={`absolute -top-10 -right-10 size-32 rounded-full ${i % 2 ? "bg-coral/10" : "bg-foam"}`}
              />
              <span className="relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-ocean to-sea text-white shadow-md shadow-ocean/20">
                <TreatmentIcon slug={t.slug} className="size-7" />
              </span>
              <h3 className="relative mt-6 font-serif text-2xl text-deep">{t.name}</h3>
              <p className="relative mt-3 leading-relaxed">{t.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="nosotros" className="scroll-mt-10 bg-sand-2 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          {/* TODO: reemplazar por una foto de la Dra. Escudero y su equipo. */}
          <Image
            src="/img/hero-logo-sillon.jpg"
            alt="Consultorio de Goldent"
            width={1400}
            height={1400}
            className="aspect-[4/5] w-full rounded-t-full rounded-b-[2rem] object-cover shadow-2xl shadow-deep/20"
          />
          <div className="absolute -right-4 bottom-10 rounded-2xl bg-white px-5 py-4 shadow-xl md:-right-10">
            <p className="font-serif text-4xl text-ocean">+{site.yearsExperience}</p>
            <p className="text-sm">años cuidando sonrisas</p>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-widest text-ocean uppercase">Dra. Escudero y equipo</p>
          <h2 className="mt-3 font-serif text-4xl text-deep md:text-5xl">Un equipo que te hace sentir en casa</h2>
          <p className="mt-6 text-lg leading-relaxed">{site.doctor.bio}</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="border-l-2 border-coral pl-4">
                <h3 className="font-semibold text-deep">{r.title}</h3>
                <p className="mt-1 text-sm leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="relative bg-deep text-white">
      <Wave className="bg-sand-2 text-deep" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading kicker="Tu primera visita" title="Así de fácil es empezar" light />
        <ol className="mt-14 grid gap-10 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full border-2 border-sea font-serif text-2xl text-coral">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <Wave className="text-sand" />
    </section>
  );
}

function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-10 py-20">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading kicker="Preguntas frecuentes" title="Lo que más nos preguntan" />
        <div className="mt-12 space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-sand-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-deep">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-foam text-ocean transition group-open:rotate-45 group-open:bg-coral group-open:text-white">
                  <PlusIcon className="size-4" />
                </span>
              </summary>
              <p className="mt-4 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="scroll-mt-10 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-ocean to-deep text-white shadow-2xl shadow-deep/20 lg:grid lg:grid-cols-2">
          <div className="p-8 md:p-12">
            <p className="text-sm font-semibold tracking-widest text-coral uppercase">Contáctanos</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Reserva tu cita</h2>
            <p className="mt-3 text-white/80">Déjanos tus datos y continúa la conversación por WhatsApp.</p>
            <BookingForm
              classes={{
                form: "mt-8 space-y-4",
                field: "flex flex-col gap-1.5",
                label: "text-sm font-medium text-white/90",
                input:
                  "w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-coral focus:outline-none [&>option]:text-deep",
                button: `${btnCoral} mt-2 w-full`,
                note: "text-center text-xs text-white/60",
              }}
            />
          </div>
          <div className="flex flex-col bg-white/5">
            <iframe
              title="Mapa de Goldent en Chorrillos"
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full lg:h-auto lg:flex-1"
            />
            <ul className="grid gap-6 p-8 sm:grid-cols-2 md:p-10">
              <li className="flex gap-3">
                <PhoneIcon className="size-6 shrink-0 text-coral" />
                <div>
                  <p className="text-sm text-white/60">Teléfono / WhatsApp</p>
                  <a href={site.phone.href} className="font-semibold hover:text-coral">
                    {site.phone.display}
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <PinIcon className="size-6 shrink-0 text-coral" />
                <div>
                  <p className="text-sm text-white/60">Dirección</p>
                  <a href={mapsLinkUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-coral">
                    {site.address.street}, {site.address.city}
                  </a>
                </div>
              </li>
              <li className="flex gap-3 sm:col-span-2">
                <ClockIcon className="size-6 shrink-0 text-coral" />
                <div className="text-sm">
                  <p className="text-white/60">Horario</p>
                  {site.hours.map((h) => (
                    <p key={h.days}>
                      <span className="font-semibold">{h.days}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-deep text-white/70">
      <Wave className="bg-sand text-deep" />
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-6 pt-4 pb-12 text-center text-sm">
        <span className="font-serif text-3xl text-white">Goldent</span>
        <nav className="flex flex-wrap justify-center gap-5">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-coral">
              {item.label}
            </a>
          ))}
        </nav>
        <p>
          © {new Date().getFullYear()} {site.name} · {site.address.district}, {site.address.city},{" "}
          {site.address.country}
        </p>
      </div>
    </footer>
  );
}
