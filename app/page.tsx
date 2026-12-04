import Image from "next/image";
import { faqs, nav, reasons, site, steps, treatments, type TreatmentSlug } from "@/lib/site";
import { mapsEmbedUrl, mapsLinkUrl, whatsappUrl } from "@/lib/whatsapp";
import { BookingForm } from "@/components/shared/BookingForm";
import { MobileMenu } from "@/components/shared/MobileMenu";
import {
  CheckIcon,
  ClockIcon,
  PhoneIcon,
  PinIcon,
  PlusIcon,
  ToothIcon,
  TreatmentIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

const palette: Record<TreatmentSlug, { bg: string; icon: string }> = {
  endodoncia: { bg: "bg-sky-soft", icon: "bg-sky" },
  ortodoncia: { bg: "bg-lilac-soft", icon: "bg-lilac" },
  estetica: { bg: "bg-sun-soft", icon: "bg-sun" },
  implantes: { bg: "bg-leaf-soft", icon: "bg-leaf" },
  rehabilitacion: { bg: "bg-berry-soft", icon: "bg-berry" },
  odontopediatria: { bg: "bg-sun-soft", icon: "bg-berry" },
};

const btnMain =
  "inline-flex items-center justify-center gap-2 rounded-full bg-berry px-7 py-3.5 font-display text-lg font-medium text-white shadow-[0_6px_0_0_#d94d70] transition hover:translate-y-0.5 hover:shadow-[0_4px_0_0_#d94d70] active:translate-y-1.5 active:shadow-none";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Treatments />
        <Kids />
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
        className="fixed right-5 bottom-5 z-50 grid size-16 place-items-center rounded-full bg-leaf text-white shadow-[0_6px_0_0_#2e9c66] transition hover:-translate-y-1"
      >
        <WhatsAppIcon className="size-8" />
      </a>
    </>
  );
}

function Logo() {
  return (
    <a href="#inicio" className="flex items-center gap-2" aria-label="Goldent, inicio">
      <span className="grid size-11 place-items-center rounded-2xl bg-white shadow-sm ring-2 ring-sun">
        <Image src="/img/tooth-mark.png" alt="" width={241} height={208} className="h-6 w-auto" priority />
      </span>
      <span className="font-display text-2xl font-semibold text-plum">Goldent</span>
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 font-display text-plum transition hover:bg-sun-soft"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={site.phone.href}
          className="hidden items-center gap-2 rounded-full bg-sun px-5 py-2.5 font-display font-medium text-plum lg:flex"
        >
          <PhoneIcon className="size-5" /> {site.phone.display}
        </a>
        <MobileMenu
          classes={{
            button: "rounded-2xl bg-sun p-2.5 text-plum",
            panel:
              "absolute inset-x-4 top-full mt-1 flex flex-col gap-1 rounded-[2rem] border-4 border-sun bg-white p-4 shadow-xl",
            link: "rounded-2xl px-4 py-3 font-display text-lg text-plum hover:bg-sun-soft",
            extra: "pt-2",
          }}
        >
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${btnMain} w-full`}>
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
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-10 pb-20 lg:grid-cols-2 lg:pt-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-leaf-soft px-4 py-1.5 font-display text-leaf">
            <ToothIcon className="size-5" /> Dentista familiar en {site.address.district}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] font-semibold text-plum md:text-7xl">
            Sonrisas felices para <span className="text-berry">toda la familia</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            Con más de {site.yearsExperience} años de experiencia, en Goldent creamos la sonrisa perfecta para
            grandes y chicos. ¡Agenda tu cita y descubre la diferencia!
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={btnMain}>
              <WhatsAppIcon className="size-5" /> Agenda tu cita
            </a>
            <a href="#tratamientos" className="font-display text-lg text-plum underline decoration-sun decoration-4 underline-offset-8">
              Ver tratamientos
            </a>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <div aria-hidden className="blob absolute inset-0 bg-sun" />
          <div aria-hidden className="blob absolute inset-6 rotate-12 bg-berry-soft" />
          <div className="absolute inset-12 grid place-items-center">
            <Image
              src="/img/hero-logo-sillon.jpg"
              alt="Consultorio de Goldent"
              width={1400}
              height={1400}
              priority
              className="blob aspect-square w-full object-cover shadow-xl"
            />
          </div>
          <Bubble className="top-2 -left-2 bg-sky text-white" label="Sin dolor" delay="0s">
            <CheckIcon className="size-5" />
          </Bubble>
          <Bubble className="right-0 bottom-10 bg-leaf text-white" label="Niños y adultos" delay="1s">
            <TreatmentIcon slug="odontopediatria" className="size-5" />
          </Bubble>
          <Bubble className="bottom-2 left-6 bg-white text-plum" label={`+${site.yearsExperience} años`} delay="2s">
            <span className="text-sun">★</span>
          </Bubble>
        </div>
      </div>
    </section>
  );
}

function Bubble({
  className,
  label,
  delay,
  children,
}: {
  className: string;
  label: string;
  delay: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{ animationDelay: delay }}
      className={`animate-bob absolute flex items-center gap-2 rounded-full px-4 py-2 font-display shadow-lg ${className}`}
    >
      {children}
      {label}
    </div>
  );
}

function Heading({ kicker, title, center = true }: { kicker: string; title: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : ""}>
      <p className="font-display text-lg text-berry">{kicker}</p>
      <h2 className="mt-2 font-display text-4xl font-semibold text-plum md:text-5xl">{title}</h2>
    </div>
  );
}

function Treatments() {
  return (
    <section id="tratamientos" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <Heading kicker="Nuestros tratamientos" title="Todo para tu sonrisa, en un solo lugar" />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t) => (
            <article key={t.slug} className={`rounded-[2rem] p-8 transition hover:-rotate-1 ${palette[t.slug].bg}`}>
              <span
                className={`grid size-16 place-items-center rounded-3xl text-white shadow-md ${palette[t.slug].icon}`}
              >
                <TreatmentIcon slug={t.slug} className="size-8" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold text-plum">{t.name}</h3>
              <p className="mt-3 leading-relaxed">{t.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Kids() {
  const kids = treatments.find((t) => t.slug === "odontopediatria")!;
  return (
    <section className="px-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-sky px-8 py-14 text-white md:px-14">
        <div aria-hidden className="absolute -top-16 -right-10 size-64 rounded-full bg-white/15" />
        <div aria-hidden className="absolute -bottom-20 left-1/3 size-56 rounded-full bg-white/10" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-display text-lg text-sun-soft">Odontopediatría</p>
            <h2 className="mt-2 font-display text-4xl font-semibold md:text-5xl">¡Los peques son bienvenidos!</h2>
            <p className="mt-4 max-w-xl text-lg text-white/90">{kids.description}</p>
          </div>
          <ul className="grid gap-3">
            {kids.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 rounded-2xl bg-white/15 px-5 py-4 font-display text-lg">
                <span className="grid size-8 place-items-center rounded-full bg-sun text-plum">
                  <CheckIcon className="size-5" />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function About() {
  const colors = ["bg-sun-soft", "bg-leaf-soft", "bg-lilac-soft", "bg-berry-soft"];
  return (
    <section id="nosotros" className="scroll-mt-20 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <div>
          <Heading kicker="Dra. Escudero y equipo" title="Te cuidamos como a nuestra familia" center={false} />
          <p className="mt-6 text-lg leading-relaxed">{site.doctor.bio}</p>
          <div className="mt-8 inline-flex items-center gap-4 rounded-full bg-white py-2 pr-6 pl-2 shadow-sm">
            {/* TODO: reemplazar por la foto de la Dra. Escudero. */}
            <span className="grid size-12 place-items-center rounded-full bg-berry font-display text-lg text-white">
              DE
            </span>
            <div>
              <p className="font-display text-lg text-plum">{site.doctor.name}</p>
              <p className="text-sm">{site.doctor.title}</p>
            </div>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <div key={r.title} className={`rounded-[2rem] p-7 ${colors[i]} ${i % 2 ? "sm:translate-y-6" : ""}`}>
              <h3 className="font-display text-xl font-semibold text-plum">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const dots = ["bg-sun", "bg-berry", "bg-sky", "bg-leaf"];
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <Heading kicker="Paso a paso" title="Tu visita, sin estrés" />
        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute top-8 right-[12%] left-[12%] hidden border-t-4 border-dashed border-sun md:block"
          />
          <ol className="relative grid gap-10 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span
                className={`mx-auto grid size-16 place-items-center rounded-full font-display text-2xl font-semibold text-white ring-8 ring-white ${dots[i]}`}
              >
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-plum">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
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
    <section id="preguntas" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-3xl px-5">
        <Heading kicker="Preguntas frecuentes" title="¿Tienes alguna duda?" />
        <div className="mt-12 space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-3xl border-4 border-sun-soft bg-white p-6 open:border-sun">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-plum">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sun text-plum transition group-open:rotate-45">
                  <PlusIcon className="size-5" />
                </span>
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
    <section id="contacto" className="scroll-mt-20 pb-24">
      <div className="mx-auto max-w-7xl px-5">
        <Heading kicker="Contáctanos" title="¡Te esperamos en Goldent!" />
        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-[2.5rem] bg-sun p-8 md:p-10">
            <h3 className="font-display text-3xl font-semibold text-plum">Pide tu cita</h3>
            <BookingForm
              buttonLabel="Enviar por WhatsApp"
              classes={{
                form: "mt-6 space-y-4",
                field: "flex flex-col gap-1.5",
                label: "font-display text-plum",
                input:
                  "w-full rounded-2xl border-2 border-transparent bg-white px-4 py-3 text-plum placeholder:text-plum/40 focus:border-berry focus:outline-none",
                button: `${btnMain} mt-2 w-full`,
                note: "text-center text-sm text-plum/70",
              }}
            />
          </div>
          <div className="flex flex-col gap-4">
            <a
              href={site.phone.href}
              className="flex items-center gap-4 rounded-[2rem] bg-berry-soft p-6 transition hover:-rotate-1"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-berry text-white">
                <PhoneIcon className="size-6" />
              </span>
              <div>
                <p className="text-sm">Llámanos o escríbenos</p>
                <p className="font-display text-2xl text-plum">{site.phone.display}</p>
              </div>
            </a>
            <a
              href={mapsLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-[2rem] bg-sky-soft p-6 transition hover:-rotate-1"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-sky text-white">
                <PinIcon className="size-6" />
              </span>
              <div>
                <p className="text-sm">Encuéntranos en</p>
                <p className="font-display text-2xl text-plum">
                  {site.address.street}, {site.address.city}
                </p>
              </div>
            </a>
            <div className="flex gap-4 rounded-[2rem] bg-leaf-soft p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-leaf text-white">
                <ClockIcon className="size-6" />
              </span>
              <div>
                <p className="text-sm">Horario</p>
                {site.hours.map((h) => (
                  <p key={h.days} className="font-display text-plum">
                    {h.days}: <span className="font-sans">{h.time}</span>
                  </p>
                ))}
              </div>
            </div>
            <iframe
              title="Mapa de Goldent en Chorrillos"
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-56 w-full flex-1 rounded-[2rem] border-4 border-white shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-plum py-12 text-white/75">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 text-center">
        <p className="font-display text-3xl text-white">
          Goldent <span className="text-sun">♥</span>
        </p>
        <nav className="flex flex-wrap justify-center gap-5 font-display">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-sun">
              {item.label}
            </a>
          ))}
        </nav>
        <p className="text-sm">
          © {new Date().getFullYear()} {site.name} · {site.address.district}, {site.address.city},{" "}
          {site.address.country}
        </p>
      </div>
    </footer>
  );
}
