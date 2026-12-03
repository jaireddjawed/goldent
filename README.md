# Goldent — sitio web (Next.js)

Plantillas de sitio para **Goldent**, clínica dental de la Dra. Escudero en Chorrillos, Lima.

Cada diseño vive en su propia rama:

| Rama | Estilo |
| --- | --- |
| `template/clasico-dorado` | Lujo negro y dorado, fiel a la marca actual |
| `template/moderno-minimal` | Blanco, limpio, acentos menta |
| `template/costa-chorrillos` | Inspirado en el mar de Chorrillos: azules, arena y olas |
| `template/familiar` | Cálido, redondeado y amigable para niños y familias |
| `template/clinica-premium` | Oscuro, tecnológico, con tarjetas de vidrio |
| `template/editorial` | Estilo revista: tipografía grande, tonos tierra |

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera el sitio estático en out/
```

## Contenido

Todos los textos y datos de la clínica (teléfono, dirección, horario, tratamientos,
preguntas frecuentes) están en [`lib/site.ts`](lib/site.ts). Los campos marcados
con `TODO` deben confirmarse con la clínica antes de publicar.

El formulario de cita no necesita servidor: arma el mensaje y abre WhatsApp
(`wa.me`) con el texto prellenado.

## Publicación

`next.config.ts` usa `output: "export"`, así que `npm run build` produce HTML
estático en `out/` (incluye `CNAME` desde `public/`). Se puede publicar en
GitHub Pages, Netlify, Vercel o cualquier hosting estático.
