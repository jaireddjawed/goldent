"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { CloseIcon, MenuIcon } from "./Icons";

export type MobileMenuClasses = {
  button?: string;
  panel?: string;
  link?: string;
  extra?: string;
};

/** Menú hamburguesa para móvil. Cada plantilla aporta sus clases. */
export function MobileMenu({
  classes = {},
  children,
}: {
  classes?: MobileMenuClasses;
  /** Contenido extra al final del panel (p. ej. botón de cita). */
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((o) => !o)}
        className={classes.button}
      >
        {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
      </button>
      {open && (
        <nav id="mobile-menu" className={classes.panel}>
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className={classes.link}>
              {item.label}
            </a>
          ))}
          {children && (
            <div className={classes.extra} onClick={() => setOpen(false)}>
              {children}
            </div>
          )}
        </nav>
      )}
    </div>
  );
}
