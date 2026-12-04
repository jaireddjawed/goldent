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

const btnGlow =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-glow px-6 py-3.5 font-display font-semibold text-night shadow-[0_0_40px_-8px] shadow-cyan/60 transition hover:brightness-110";
const btnGlass =
  "glass inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-display font-semibold text-white transition hover:bg-white/10";

// Disposición "bento": las dos primeras tarjetas ocupan más espacio en pantallas grandes.
const bentoSpan = ["lg:col-span-2", "", "", "", "", "lg:col-span-2"];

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
        className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-2xl bg-glow text-night shadow-[0_0_40px_-6px] shadow-cyan/70 transition hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-display text-xs tracking-widest text-cyan uppercase">
      <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
      {children}
    </p>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-night/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="Goldent, inicio">
          <Image src="/img/tooth-mark.png" alt="" width={241} height={208} className="h-7 w-auto" priority />
          <span className="font-display text-xl font-bold tracking-tight text-white">
            GOLDENT
          </span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-slate-400 transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${btnGlow} py-2.5 text-sm max-lg:hidden`}>
          Agendar cita
        </a>
        <MobileMenu
          classes={{
            button: "glass rounded-xl p-2.5 text-white",
            panel:
              "absolute inset-x-4 top-full mt-2 flex flex-col rounded-2xl border border-white/10 bg-night-2/95 p-4 shadow-2xl backdrop-blur-xl",
            link: "rounded-xl px-4 py-3 text-slate-200 hover:bg-white/5",
            extra: "pt-2",
          }}
        >
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${btnGlow} w-full`}>
            Agendar cita
          </a>
        </MobileMenu>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div aria-hidden className="absolute -top-32 left-1/4 size-[32rem] rounded-full bg-cyan/20 blur-[120px]" />
      <div aria-hidden className="absolute top-20 right-0 size-[28rem] rounded-full bg-violet/25 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
        <div>
          <Label>Clínica dental · {site.address.district}</Label>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] font-bold tracking-tight text-white md:text-7xl">
            Odontología de <span className="text-glow">precisión</span> para tu sonrisa
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            Con más de {site.yearsExperience} años de experiencia, en Goldent creamos la sonrisa perfecta para
            ti. ¡Agenda tu cita y descubre la diferencia!
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={btnGlow}>
              <WhatsAppIcon className="size-5" /> Agendar por WhatsApp
            </a>
            <a href={site.phone.href} className={btnGlass}>
              <PhoneIcon className="size-5" /> {site.phone.display}
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="glass rounded-3xl p-3">
            <Image
              src="/img/hero-logo-sillon.jpg"
              alt="Consultorio de Goldent"
              width={1400}
              height={1400}
              priority
              className="aspect-square w-full rounded-2xl object-cover"
            />
          </div>
          <div className="glass absolute -bottom-6 -left-4 rounded-2xl p-4 sm:-left-10">
            <p className="font-display text-3xl font-bold text-white">+{site.yearsExperience}</p>
            <p className="text-xs text-slate-400">años de experiencia</p>
          </div>
          <div className="glass absolute -top-5 -right-2 flex items-center gap-2 rounded-2xl px-4 py-3 sm:-right-6">
            <span className="grid size-8 place-items-center rounded-lg bg-glow text-night">
              <TreatmentIcon slug="estetica" className="size-5" />
            </span>
            <p className="text-sm font-medium text-white">Blanqueamiento LED</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Treatments() {
  return (
    <section id="tratamientos" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <Label>Tratamientos</Label>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
            Seis especialidades, un mismo estándar
          </h2>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {treatments.map((t, i) => (
            <article
              key={t.slug}
              className={`glass group relative overflow-hidden rounded-3xl p-8 transition hover:border-cyan/40 ${bentoSpan[i]}`}
            >
              <div
                aria-hidden
                className="absolute -top-20 -right-20 size-48 rounded-full bg-cyan/0 blur-3xl transition group-hover:bg-cyan/20"
              />
              <span className="relative grid size-12 place-items-center rounded-xl border border-white/10 bg-white/5 text-cyan">
                <TreatmentIcon slug={t.slug} className="size-6" />
              </span>
              <h3 className="relative mt-6 font-display text-xl font-semibold text-white">{t.name}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-400">{t.description}</p>
              <ul className="relative mt-5 flex flex-wrap gap-2">
                {t.highlights.map((h) => (
                  <li key={h} className="rounded-md border border-white/10 px-2 py-1 text-xs text-slate-300">
                    {h}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="nosotros" className="scroll-mt-20 border-y border-white/5 bg-night-2 py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">
        <div>
          <Label>Dra. Escudero y equipo</Label>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
            Tecnología con trato humano
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-400">{site.doctor.bio}</p>
          <div className="glass mt-8 flex items-center gap-4 rounded-2xl p-4">
            {/* TODO: reemplazar por la foto de la Dra. Escudero. */}
            <span className="grid size-12 place-items-center rounded-xl bg-glow font-display font-bold text-night">
              DE
            </span>
            <div>
              <p className="font-display font-semibold text-white">{site.doctor.name}</p>
              <p className="text-sm text-slate-400">{site.doctor.title}</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="glass rounded-2xl p-6">
              <span className="grid size-9 place-items-center rounded-lg bg-cyan/10 text-cyan">
                <CheckIcon className="size-5" />
              </span>
              <h3 className="mt-4 font-display font-semibold text-white">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <Label>Proceso</Label>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
            De la primera cita a tu nueva sonrisa
          </h2>
        </div>
        <ol className="mt-14 grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="glass relative rounded-2xl p-6">
              <span className="font-display text-5xl font-bold text-white/10">0{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
              {i < steps.length - 1 && (
                <ArrowRightIcon className="absolute top-1/2 -right-3.5 z-10 hidden size-5 -translate-y-1/2 text-cyan md:block" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-20 pb-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <Label>FAQ</Label>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white">Preguntas frecuentes</h2>
        </div>
        <div className="mt-12 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="glass group rounded-2xl px-6 py-5 open:border-cyan/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-medium text-white">
                {f.q}
                <PlusIcon className="size-5 shrink-0 text-cyan transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="relative scroll-mt-20 overflow-hidden pb-24">
      <div aria-hidden className="absolute bottom-0 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-violet/15 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="glass grid overflow-hidden rounded-3xl lg:grid-cols-2">
          <div className="p-8 md:p-12">
            <Label>Contáctanos</Label>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white">Agenda tu evaluación</h2>
            <BookingForm
              classes={{
                form: "mt-8 space-y-4",
                field: "flex flex-col gap-1.5",
                label: "text-xs font-medium tracking-wide text-slate-400 uppercase",
                input:
                  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan focus:outline-none [&>option]:bg-night-2",
                button: `${btnGlow} mt-2 w-full`,
                note: "text-center text-xs text-slate-500",
              }}
            />
          </div>
          <div className="flex flex-col border-t border-white/10 lg:border-t-0 lg:border-l">
            <iframe
              title="Mapa de Goldent en Chorrillos"
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full opacity-80 grayscale lg:h-auto lg:flex-1"
            />
            <dl className="grid gap-px bg-white/10 sm:grid-cols-3">
              <div className="bg-night-2 p-6">
                <dt className="flex items-center gap-2 text-xs text-slate-500 uppercase">
                  <PhoneIcon className="size-4 text-cyan" /> Teléfono
                </dt>
                <dd className="mt-2">
                  <a href={site.phone.href} className="font-display font-semibold text-white hover:text-cyan">
                    {site.phone.display}
                  </a>
                </dd>
              </div>
              <div className="bg-night-2 p-6">
                <dt className="flex items-center gap-2 text-xs text-slate-500 uppercase">
                  <PinIcon className="size-4 text-cyan" /> Dirección
                </dt>
                <dd className="mt-2">
                  <a
                    href={mapsLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display font-semibold text-white hover:text-cyan"
                  >
                    {site.address.street}, {site.address.city}
                  </a>
                </dd>
              </div>
              <div className="bg-night-2 p-6">
                <dt className="flex items-center gap-2 text-xs text-slate-500 uppercase">
                  <ClockIcon className="size-4 text-cyan" /> Horario
                </dt>
                {site.hours.map((h) => (
                  <dd key={h.days} className="mt-1 text-xs text-slate-300">
                    {h.days}: {h.time}
                  </dd>
                ))}
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 text-sm text-slate-500">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <span className="font-display font-bold tracking-tight text-white">GOLDENT</span>
        <nav className="flex flex-wrap justify-center gap-5">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <p>
          © {new Date().getFullYear()} {site.name} · {site.address.district}, {site.address.city}
        </p>
      </div>
    </footer>
  );
}
