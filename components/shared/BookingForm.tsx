"use client";

import { useId, useState, type FormEvent } from "react";
import { treatments } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export type BookingFormClasses = {
  form?: string;
  field?: string;
  label?: string;
  input?: string;
  button?: string;
  note?: string;
};

/**
 * Formulario de cita sin backend: arma un mensaje y abre WhatsApp con el
 * texto prellenado. Cada plantilla le pasa sus propias clases.
 */
export function BookingForm({
  classes = {},
  buttonLabel = "Enviar por WhatsApp",
}: {
  classes?: BookingFormClasses;
  buttonLabel?: string;
}) {
  const id = useId();
  const [name, setName] = useState("");
  const [treatment, setTreatment] = useState("");
  const [when, setWhen] = useState("");
  const [notes, setNotes] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      "Hola Goldent, quisiera agendar una cita.",
      `Nombre: ${name.trim()}`,
      treatment && `Tratamiento: ${treatment}`,
      when.trim() && `Horario preferido: ${when.trim()}`,
      notes.trim() && `Comentario: ${notes.trim()}`,
    ].filter(Boolean);
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className={classes.form}>
      <div className={classes.field}>
        <label htmlFor={`${id}-name`} className={classes.label}>
          Nombre
        </label>
        <input
          id={`${id}-name`}
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tu nombre"
          className={classes.input}
        />
      </div>
      <div className={classes.field}>
        <label htmlFor={`${id}-treatment`} className={classes.label}>
          Tratamiento
        </label>
        <select
          id={`${id}-treatment`}
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          className={classes.input}
        >
          <option value="">Evaluación general</option>
          {treatments.map((t) => (
            <option key={t.slug} value={t.name}>
              {t.name}
            </option>
          ))}
        </select>
      </div>
      <div className={classes.field}>
        <label htmlFor={`${id}-when`} className={classes.label}>
          Día u horario preferido
        </label>
        <input
          id={`${id}-when`}
          value={when}
          onChange={(e) => setWhen(e.target.value)}
          placeholder="Ej. martes por la tarde"
          className={classes.input}
        />
      </div>
      <div className={classes.field}>
        <label htmlFor={`${id}-notes`} className={classes.label}>
          Comentario (opcional)
        </label>
        <textarea
          id={`${id}-notes`}
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Cuéntanos brevemente qué necesitas"
          className={classes.input}
        />
      </div>
      <button type="submit" className={classes.button}>
        {buttonLabel}
      </button>
      <p className={classes.note}>Se abrirá WhatsApp con tu mensaje listo para enviar.</p>
    </form>
  );
}
