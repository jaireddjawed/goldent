import Image from "next/image";
import { faqs, nav, reasons, site, steps, treatments } from "@/lib/site";
import { mapsEmbedUrl, mapsLinkUrl, whatsappUrl } from "@/lib/whatsapp";
import { BookingForm } from "@/components/shared/BookingForm";
import { MobileMenu } from "@/components/shared/MobileMenu";
import { ArrowRightIcon, PlusIcon, TreatmentIcon, WhatsAppIcon } from "@/components/shared/Icons";

const btnInk =
  "inline-flex items-center justify-center gap-3 bg-ink px-7 py-4 text-sm font-semibold tracking-wide text-paper uppercase transition hover:bg-terra";

export default function Home() {
  return (
    <>
      <Masthead />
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
        className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full bg-terra text-paper shadow-lg transition hover:bg-ink"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}

function Masthead() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-paper">
      <div className="hidden border-b border-ink/15 md:block">
        <div className="mx-auto flex max-w-7xl justify-between px-6 py-2 text-[11px] tracking-[0.25em] text-ink-soft uppercase">
          <span>
            {site.address.district} · {site.address.city} · {site.address.country}
          </span>
          <span>Odontología estética y familiar</span>
          <a href={site.phone.href} className="hover:text-terra">
            Tel. {site.phone.display}
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#inicio" className="font-serif text-4xl leading-none tracking-tight" aria-label="Goldent, inicio">
          Goldent<span className="text-terra">.</span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-soft transition hover:text-ink hover:underline hover:decoration-terra hover:underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${btnInk} py-3 max-lg:hidden`}>
          Reservar
        </a>
        <MobileMenu
          classes={{
            button: "border border-ink p-2",
            panel: "absolute inset-x-0 top-full flex flex-col border-b border-ink bg-paper px-6 pb-6",
            link: "border-b border-ink/15 py-4 font-serif text-3xl",
            extra: "pt-5",
          }}
        >
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${btnInk} w-full`}>
            Reservar cita
          </a>
        </MobileMenu>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="border-b border-ink">
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-16 lg:pt-20">
        <p className="text-xs font-semibold tracking-[0.3em] text-terra uppercase">
          Clínica dental en {site.address.district}
        </p>
        <h1 className="mt-6 font-serif text-[clamp(3.5rem,11vw,10rem)] leading-[0.9] tracking-tight">
          Sonrisas con <em className="text-terra">carácter</em>.
        </h1>
        <div className="mt-12 grid gap-10 border-t border-ink/20 pt-10 lg:grid-cols-12">
          <p className="text-xl leading-relaxed text-ink-soft lg:col-span-4">
            Con más de {site.yearsExperience} años de experiencia, en Goldent creamos la sonrisa perfecta para
            ti. ¡Agenda tu cita y descubre la diferencia!
          </p>
          <div className="flex flex-col items-start gap-4 lg:col-span-3">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={btnInk}>
              Agendar cita <ArrowRightIcon className="size-4" />
            </a>
            <a href={site.phone.href} className="text-sm font-semibold underline decoration-terra underline-offset-4">
              o llámanos al {site.phone.display}
            </a>
          </div>
          <figure className="lg:col-span-5">
            <Image
              src="/img/hero-logo-sillon.jpg"
              alt="Consultorio de Goldent"
              width={1400}
              height={1400}
              priority
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="mt-3 flex justify-between text-xs tracking-wide text-ink-soft uppercase">
              <span>Consultorio Goldent</span>
              <span>{site.address.district}, Lima</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-baseline gap-6 border-b border-ink pb-6">
      <span className="text-xs font-semibold tracking-[0.3em] text-terra">{index}</span>
      <h2 className="font-serif text-5xl leading-none md:text-7xl">{title}</h2>
    </div>
  );
}

function Treatments() {
  return (
    <section id="tratamientos" className="scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead index="I." title="Tratamientos" />
        <ol>
          {treatments.map((t, i) => (
            <li
              key={t.slug}
              className="group grid gap-6 border-b border-ink/20 py-10 transition hover:bg-paper-2/60 md:grid-cols-12 md:px-4"
            >
              <span className="font-serif text-3xl text-ink-soft md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="md:col-span-4">
                <h3 className="flex items-center gap-3 font-serif text-4xl leading-tight transition group-hover:text-terra">
                  {t.name}
                </h3>
                <TreatmentIcon slug={t.slug} className="mt-4 size-8 text-terra" />
              </div>
              <p className="leading-relaxed text-ink-soft md:col-span-4">{t.description}</p>
              <ul className="space-y-1.5 text-sm md:col-span-3">
                {t.highlights.map((h) => (
                  <li key={h} className="border-l-2 border-terra pl-3">
                    {h}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="nosotros" className="scroll-mt-28 bg-ink py-24 text-paper">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-baseline gap-6 border-b border-paper/30 pb-6">
          <span className="text-xs font-semibold tracking-[0.3em] text-terra">II.</span>
          <h2 className="font-serif text-5xl leading-none md:text-7xl">Dra. Escudero y equipo</h2>
        </div>
        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <blockquote className="lg:col-span-7">
            <p className="font-serif text-4xl leading-tight md:text-5xl">
              “Cada sonrisa es <em className="text-terra">única</em>; por eso cada plan de tratamiento también lo
              es.”
            </p>
            <footer className="mt-8 flex items-center gap-4">
              {/* TODO: reemplazar por la foto de la Dra. Escudero. */}
              <Image src="/img/tooth-mark.png" alt="" width={241} height={208} className="h-10 w-auto" />
              <div>
                <p className="font-semibold">{site.doctor.name}</p>
                <p className="text-sm text-paper/60">{site.doctor.title}</p>
              </div>
            </footer>
          </blockquote>
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-paper/75 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-terra">
              {site.doctor.bio}
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-px bg-paper/20">
              {reasons.map((r) => (
                <div key={r.title} className="bg-ink p-5">
                  <dt className="font-serif text-2xl leading-tight">{r.title}</dt>
                  <dd className="mt-2 text-sm text-paper/60">{r.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="border-b border-ink py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead index="III." title="Tu primera visita" />
        <ol className="grid md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-ink/20 py-10 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
              <span className="font-serif text-7xl text-terra italic">{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead index="IV." title="Preguntas" />
        <div className="grid lg:grid-cols-12">
          <p className="py-10 text-ink-soft lg:col-span-4 lg:pr-10">
            Respuestas breves a las dudas más comunes. Para todo lo demás, escríbenos: te respondemos por WhatsApp.
          </p>
          <div className="lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-ink/20 py-7">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-serif text-3xl leading-tight">
                  {f.q}
                  <PlusIcon className="mt-2 size-6 shrink-0 text-terra transition group-open:rotate-45" />
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="scroll-mt-28 bg-paper-2 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead index="V." title="Contacto" />
        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href={site.phone.href} className="block font-serif text-6xl leading-none hover:text-terra md:text-7xl">
              {site.phone.display}
            </a>
            <p className="mt-3 text-sm tracking-[0.2em] text-ink-soft uppercase">Teléfono · WhatsApp</p>
            <dl className="mt-10 space-y-6 border-t border-ink/20 pt-8">
              <div>
                <dt className="text-xs font-semibold tracking-[0.25em] text-terra uppercase">Dirección</dt>
                <dd className="mt-1 text-lg">
                  <a href={mapsLinkUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    {site.address.street}, {site.address.city}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.25em] text-terra uppercase">Horario</dt>
                {site.hours.map((h) => (
                  <dd key={h.days} className="mt-1 flex justify-between border-b border-dotted border-ink/30 py-1">
                    <span>{h.days}</span>
                    <span className="text-ink-soft">{h.time}</span>
                  </dd>
                ))}
              </div>
            </dl>
            <iframe
              title="Mapa de Goldent en Chorrillos"
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-10 h-64 w-full border border-ink sepia-[.35]"
            />
          </div>
          <div className="border border-ink bg-paper p-8 md:p-12 lg:col-span-7">
            <h3 className="font-serif text-5xl leading-none">Reserva tu cita</h3>
            <p className="mt-3 text-ink-soft">Completa el formulario y continúa la conversación por WhatsApp.</p>
            <BookingForm
              buttonLabel="Enviar por WhatsApp →"
              classes={{
                form: "mt-10 space-y-7",
                field: "flex flex-col gap-1",
                label: "text-xs font-semibold tracking-[0.25em] text-ink-soft uppercase",
                input:
                  "w-full border-0 border-b border-ink/40 bg-transparent px-0 py-2 text-lg placeholder:text-ink/30 focus:border-terra focus:ring-0 focus:outline-none",
                button: `${btnInk} w-full`,
                note: "text-center text-xs text-ink-soft",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink py-12">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-serif text-[clamp(4rem,16vw,14rem)] leading-[0.8] tracking-tight">
          Goldent<span className="text-terra">.</span>
        </p>
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-ink/20 pt-6 text-sm text-ink-soft md:flex-row">
          <nav className="flex flex-wrap gap-6">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <p>
            © {new Date().getFullYear()} {site.name} · {site.address.district}, {site.address.city},{" "}
            {site.address.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
