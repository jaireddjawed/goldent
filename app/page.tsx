import Image from "next/image";
import { faqs, nav, reasons, site, steps, treatments } from "@/lib/site";
import { mapsEmbedUrl, mapsLinkUrl, whatsappUrl } from "@/lib/whatsapp";
import { BookingForm } from "@/components/shared/BookingForm";
import { MobileMenu } from "@/components/shared/MobileMenu";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  PhoneIcon,
  PinIcon,
  PlusIcon,
  TreatmentIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-heading px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-mint-700";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-3.5 text-sm font-semibold text-heading transition hover:border-mint-500 hover:text-mint-700";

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
        className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full bg-mint-500 text-white shadow-lg shadow-mint-500/30 transition hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}

function Logo() {
  return (
    <a href="#inicio" className="flex items-center gap-2.5" aria-label="Goldent, inicio">
      <Image src="/img/tooth-mark.png" alt="" width={241} height={208} className="h-8 w-auto" priority />
      <span className="text-xl font-bold tracking-tight text-heading">
        Goldent<span className="text-mint-500">.</span>
      </span>
    </a>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-mint-50 px-3 py-1 text-xs font-semibold text-mint-700">
      <span className="size-1.5 rounded-full bg-mint-500" />
      {children}
    </p>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-heading"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} max-lg:hidden`}>
          Agendar cita
        </a>
        <MobileMenu
          classes={{
            button: "rounded-full p-2 text-heading hover:bg-slate-50",
            panel:
              "absolute inset-x-4 top-full mt-2 flex flex-col rounded-3xl border border-slate-100 bg-white p-4 shadow-xl",
            link: "rounded-2xl px-4 py-3 font-medium text-heading hover:bg-mint-50",
            extra: "pt-2",
          }}
        >
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} w-full`}>
            Agendar cita
          </a>
        </MobileMenu>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="mx-auto max-w-6xl px-6 pt-14 pb-20 lg:pt-24">
      <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <Eyebrow>Clínica dental en {site.address.district}</Eyebrow>
          <h1 className="mt-6 text-5xl leading-[1.05] font-bold tracking-tight text-heading md:text-6xl lg:text-7xl">
            Sonrisas sanas, <span className="text-mint-500">sin complicaciones.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">
            Con más de {site.yearsExperience} años de experiencia, en Goldent creamos la sonrisa perfecta para
            ti. ¡Agenda tu cita y descubre la diferencia!
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
              <WhatsAppIcon className="size-4" /> Agendar por WhatsApp
            </a>
            <a href="#tratamientos" className={btnGhost}>
              Ver tratamientos <ArrowRightIcon className="size-4" />
            </a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-slate-100 pt-8">
            <div>
              <dt className="text-xs text-slate-500">Experiencia</dt>
              <dd className="mt-1 text-2xl font-bold text-heading">+{site.yearsExperience} años</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Especialidades</dt>
              <dd className="mt-1 text-2xl font-bold text-heading">{treatments.length}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Ubicación</dt>
              <dd className="mt-1 text-2xl font-bold text-heading">Chorrillos</dd>
            </div>
          </dl>
        </div>
        <div className="relative">
          <div aria-hidden className="absolute -top-6 -right-6 size-48 rounded-full bg-mint-100 blur-2xl" />
          <Image
            src="/img/hero-logo-sillon.jpg"
            alt="Consultorio de Goldent"
            width={1400}
            height={1400}
            priority
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl shadow-slate-900/10"
          />
          <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl shadow-slate-900/10 sm:-left-8">
            <span className="grid size-11 place-items-center rounded-xl bg-mint-50 text-mint-600">
              <CheckIcon className="size-6" />
            </span>
            <div>
              <p className="text-sm font-semibold text-heading">Tratamientos sin dolor</p>
              <p className="text-xs text-slate-500">Tu comodidad es lo primero</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Treatments() {
  return (
    <section id="tratamientos" className="scroll-mt-20 bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Tratamientos</Eyebrow>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading md:text-5xl">
              Todo lo que tu sonrisa necesita
            </h2>
          </div>
          <p className="max-w-sm">Seis especialidades bajo un mismo techo, para niños, jóvenes y adultos.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t) => (
            <article
              key={t.slug}
              className="group flex flex-col rounded-3xl border border-slate-100 bg-white p-8 transition hover:-translate-y-1 hover:border-mint-200 hover:shadow-xl hover:shadow-mint-500/5"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-mint-50 text-mint-600 transition group-hover:bg-mint-500 group-hover:text-white">
                <TreatmentIcon slug={t.slug} className="size-7" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-heading">{t.name}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed">{t.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {t.highlights.map((h) => (
                  <span key={h} className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                    {h}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="nosotros" className="scroll-mt-20 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <Eyebrow>Dra. Escudero y equipo</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading md:text-5xl">
            Odontología honesta y cercana
          </h2>
          <p className="mt-6 text-lg leading-relaxed">{site.doctor.bio}</p>
          <div className="mt-8 flex items-center gap-4">
            {/* TODO: reemplazar por la foto de la Dra. Escudero. */}
            <span className="grid size-14 place-items-center rounded-full bg-mint-100 text-lg font-bold text-mint-700">
              DE
            </span>
            <div>
              <p className="font-semibold text-heading">{site.doctor.name}</p>
              <p className="text-sm text-slate-500">{site.doctor.title}</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-3xl bg-slate-50 p-7">
              <CheckIcon className="size-6 text-mint-500" />
              <h3 className="mt-4 font-bold text-heading">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-[2rem] bg-heading px-8 py-14 text-white md:px-14">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">¿Cómo es tu primera visita?</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="grid size-10 place-items-center rounded-full bg-mint-500 text-sm font-bold">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-20 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Eyebrow>Preguntas frecuentes</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading">¿Tienes dudas?</h2>
          <p className="mt-4">
            Si no encuentras tu respuesta, escríbenos por WhatsApp y te ayudamos.
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-slate-100 bg-white px-6 py-5 open:bg-slate-50">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-heading">
                {f.q}
                <PlusIcon className="size-5 shrink-0 text-mint-600 transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="scroll-mt-20 bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <Eyebrow>Contáctanos</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading md:text-5xl">Agenda tu cita</h2>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
            <BookingForm
              classes={{
                form: "space-y-5",
                field: "flex flex-col gap-2",
                label: "text-sm font-medium text-heading",
                input:
                  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-heading placeholder:text-slate-400 focus:border-mint-500 focus:ring-4 focus:ring-mint-100 focus:outline-none",
                button: `${btnPrimary} w-full`,
                note: "text-center text-xs text-slate-500",
              }}
            />
          </div>
          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <a href={site.phone.href} className="rounded-3xl bg-white p-6 shadow-sm transition hover:shadow-md">
                <PhoneIcon className="size-6 text-mint-500" />
                <p className="mt-3 text-sm text-slate-500">Teléfono / WhatsApp</p>
                <p className="font-semibold text-heading">{site.phone.display}</p>
              </a>
              <a
                href={mapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-3xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <PinIcon className="size-6 text-mint-500" />
                <p className="mt-3 text-sm text-slate-500">Dirección</p>
                <p className="font-semibold text-heading">
                  {site.address.street}, {site.address.city}
                </p>
              </a>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-heading">
                <ClockIcon className="size-5 text-mint-500" />
                <p className="font-semibold">Horario de atención</p>
              </div>
              <dl className="mt-4 divide-y divide-slate-100 text-sm">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between py-2">
                    <dt>{h.days}</dt>
                    <dd className="font-medium text-heading">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <iframe
              title="Mapa de Goldent en Chorrillos"
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-56 w-full flex-1 rounded-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-100 py-10 text-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <Logo />
        <p className="text-slate-500">
          © {new Date().getFullYear()} {site.name} · {site.address.district}, {site.address.city}
        </p>
        <a href={site.phone.href} className="font-semibold text-heading hover:text-mint-700">
          {site.phone.display}
        </a>
      </div>
    </footer>
  );
}
