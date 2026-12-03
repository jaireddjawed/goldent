import Image from "next/image";
import { faqs, nav, reasons, site, steps, treatments } from "@/lib/site";
import { mapsEmbedUrl, mapsLinkUrl, whatsappUrl } from "@/lib/whatsapp";
import { BookingForm } from "@/components/shared/BookingForm";
import { MobileMenu } from "@/components/shared/MobileMenu";
import {
  CheckIcon,
  ClockIcon,
  PhoneIcon,
  PinIcon,
  PlusIcon,
  TreatmentIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Treatments />
        <About />
        <Reasons />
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
        className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full bg-gold-gradient text-ink shadow-lg shadow-black/50 transition hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}

function SectionTitle({ eyebrow, title, center }: { eyebrow: string; title: React.ReactNode; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-semibold tracking-[0.35em] text-gold uppercase">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-tight font-medium text-cream md:text-5xl">{title}</h2>
      <div className={`gold-rule mt-6 w-40 ${center ? "mx-auto" : ""}`} />
    </div>
  );
}

function TopBar() {
  return (
    <div className="hidden border-b border-white/5 bg-black text-xs text-muted md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
        <span className="flex items-center gap-2">
          <PinIcon className="size-4 text-gold" />
          {site.address.district}, {site.address.city}
        </span>
        <span className="flex items-center gap-2">
          <ClockIcon className="size-4 text-gold" />
          {site.hours[0].days}: {site.hours[0].time}
        </span>
        <a href={site.phone.href} className="flex items-center gap-2 hover:text-gold">
          <PhoneIcon className="size-4 text-gold" />
          {site.phone.display}
        </a>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gold/15 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <a href="#inicio" aria-label="Goldent, inicio">
          <Image src="/img/logo-full.png" alt="Goldent" width={569} height={230} className="h-11 w-auto" priority />
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide text-cream/80 transition hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-sm bg-gold-gradient px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-110 lg:inline-block"
        >
          Agendar cita
        </a>
        <MobileMenu
          classes={{
            button: "p-2 text-gold",
            panel:
              "absolute inset-x-0 top-full flex flex-col gap-1 border-b border-gold/20 bg-ink px-6 pt-2 pb-6 shadow-2xl",
            link: "border-b border-white/5 py-3 text-cream/90 hover:text-gold",
            extra: "pt-4",
          }}
        >
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-sm bg-gold-gradient px-5 py-3 text-center font-semibold text-ink"
          >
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
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 size-[36rem] rounded-full bg-gold/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="text-xs font-semibold tracking-[0.35em] text-gold uppercase">
            Clínica dental · {site.address.district}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] font-medium md:text-7xl">
            ¿Quieres una <em className="text-gold-gradient italic">sonrisa perfecta</em>?
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75">
            Con más de {site.yearsExperience} años de experiencia, en Goldent creamos la sonrisa perfecta para
            ti. ¡Agenda tu cita y descubre la diferencia!
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-gold-gradient px-7 py-4 font-semibold text-ink transition hover:brightness-110"
            >
              <WhatsAppIcon className="size-5" /> Agendar por WhatsApp
            </a>
            <a
              href={site.phone.href}
              className="inline-flex items-center gap-2 rounded-sm border border-gold/50 px-7 py-4 font-semibold text-gold transition hover:bg-gold/10"
            >
              <PhoneIcon className="size-5" /> {site.phone.display}
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-lg">
          <div aria-hidden className="absolute -inset-3 border border-gold/40" />
          <div aria-hidden className="absolute -inset-6 border border-gold/15" />
          <Image
            src="/img/hero-logo-sillon.jpg"
            alt="Consultorio de Goldent con el logotipo dorado"
            width={1400}
            height={1400}
            priority
            className="relative aspect-square w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { value: `+${site.yearsExperience}`, label: "años de experiencia" },
    { value: `${treatments.length}`, label: "especialidades" },
    { value: "100%", label: "atención personalizada" },
  ];
  return (
    <section className="border-y border-gold/15 bg-ink-2">
      <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-gold/15 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {items.map((s) => (
          <div key={s.label} className="py-8 text-center">
            <p className="font-display text-5xl lining-nums text-gold-gradient">{s.value}</p>
            <p className="mt-1 text-xs tracking-[0.25em] text-muted uppercase">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Treatments() {
  return (
    <section id="tratamientos" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Tratamientos" title="Especialidades para cada sonrisa" center />
        <div className="mt-16 grid gap-px bg-gold/15 md:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t) => (
            <article key={t.slug} className="group bg-ink p-10 transition hover:bg-ink-2">
              <div className="grid size-14 place-items-center rounded-full border border-gold/40 text-gold transition group-hover:bg-gold group-hover:text-ink">
                <TreatmentIcon slug={t.slug} className="size-7" />
              </div>
              <h3 className="mt-6 font-display text-3xl font-medium">{t.name}</h3>
              <p className="mt-3 leading-relaxed text-cream/70">{t.description}</p>
              <ul className="mt-6 space-y-2 text-sm text-cream/80">
                {t.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-gold" />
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
    <section id="nosotros" className="scroll-mt-20 bg-ink-2 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1fr_1.2fr]">
        {/* TODO: reemplazar por una foto de la Dra. Escudero y su equipo. */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden bg-gradient-to-br from-ink-3 to-black">
          <div aria-hidden className="absolute inset-4 border border-gold/30" />
          <div className="absolute inset-0 grid place-items-center">
            <Image src="/img/tooth-mark.png" alt="" width={241} height={208} className="w-40 opacity-90" />
          </div>
          <p className="absolute inset-x-0 bottom-10 text-center font-display text-2xl text-gold-gradient italic">
            {site.doctor.name}
          </p>
        </div>
        <div>
          <SectionTitle eyebrow="Dra. Escudero y equipo" title="Experiencia, precisión y trato cercano" />
          <p className="mt-8 text-lg leading-relaxed text-cream/75">{site.doctor.bio}</p>
          <p className="mt-4 text-sm tracking-wide text-muted">{site.doctor.title}</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {["Blanqueamiento LED", "Coronas libres de metal", "Implantes dentales", "Odontopediatría"].map((x) => (
              <div key={x} className="flex items-center gap-3 border border-gold/15 px-4 py-3 text-sm">
                <span className="size-1.5 rotate-45 bg-gold" /> {x}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Reasons() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Por qué Goldent" title="La diferencia está en los detalles" center />
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div key={r.title} className="text-center">
              <p className="font-display text-6xl lining-nums text-gold/30">0{i + 1}</p>
              <h3 className="mt-2 font-display text-2xl">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/65">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="relative overflow-hidden bg-gold-gradient py-20 text-ink">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center font-display text-4xl font-semibold md:text-5xl">Tu cita en 4 pasos</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-ink/30 pt-6">
              <span className="text-xs font-bold tracking-[0.3em]">PASO {i + 1}</span>
              <h3 className="mt-2 font-display text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/80">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <SectionTitle eyebrow="Preguntas frecuentes" title="Resolvemos tus dudas" center />
        <div className="mt-12 divide-y divide-gold/15 border-y border-gold/15">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl">
                {f.q}
                <PlusIcon className="size-5 shrink-0 text-gold transition group-open:rotate-45" />
              </summary>
              <p className="mt-4 leading-relaxed text-cream/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="scroll-mt-20 bg-ink-2 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Contáctanos" title="Agenda tu cita hoy" />
          <ul className="mt-10 space-y-6">
            <li className="flex gap-4">
              <PhoneIcon className="size-6 shrink-0 text-gold" />
              <div>
                <p className="text-xs tracking-[0.25em] text-muted uppercase">Teléfono / WhatsApp</p>
                <a href={site.phone.href} className="text-xl hover:text-gold">
                  {site.phone.display}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <PinIcon className="size-6 shrink-0 text-gold" />
              <div>
                <p className="text-xs tracking-[0.25em] text-muted uppercase">Dirección</p>
                <a href={mapsLinkUrl} target="_blank" rel="noopener noreferrer" className="text-xl hover:text-gold">
                  {site.address.street}, {site.address.city}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <ClockIcon className="size-6 shrink-0 text-gold" />
              <div>
                <p className="text-xs tracking-[0.25em] text-muted uppercase">Horario</p>
                {site.hours.map((h) => (
                  <p key={h.days}>
                    <span className="text-cream/60">{h.days}:</span> {h.time}
                  </p>
                ))}
              </div>
            </li>
          </ul>
          <iframe
            title="Mapa de Goldent en Chorrillos"
            src={mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-10 h-64 w-full border border-gold/20 grayscale"
          />
        </div>
        <div className="border border-gold/25 bg-ink p-8 md:p-10">
          <h3 className="font-display text-3xl">Solicita tu cita</h3>
          <p className="mt-2 text-sm text-cream/60">Completa tus datos y te responderemos por WhatsApp.</p>
          <BookingForm
            classes={{
              form: "mt-8 space-y-5",
              field: "flex flex-col gap-2",
              label: "text-xs tracking-[0.2em] text-muted uppercase",
              input:
                "w-full border border-white/10 bg-ink-2 px-4 py-3 text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none",
              button:
                "w-full bg-gold-gradient px-6 py-4 font-semibold text-ink transition hover:brightness-110",
              note: "text-center text-xs text-muted",
            }}
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-black py-12 text-sm text-muted">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center">
        <Image src="/img/logo-full.png" alt="Goldent" width={569} height={230} className="h-12 w-auto" />
        <nav className="flex flex-wrap justify-center gap-6">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-gold">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="gold-rule w-full max-w-md" />
        <p>
          © {new Date().getFullYear()} {site.name} · {site.address.district}, {site.address.city},{" "}
          {site.address.country}
        </p>
      </div>
    </footer>
  );
}
