import localFont from "next/font/local";

// Tipografía real sugerida por la guía de marca (Heiders Script + Artnoova,
// ver "PALETA DE COLORES Dra llamas_compressed.pdf"). Ambas son fuentes de
// marketplace de pago (no están en Google Fonts bajo licencia libre), así
// que se sustituyen por el par libre más cercano en carácter, mismo patrón
// ya usado en otros sitios del proyecto (ej. Oxanium por TT Supermolot en
// dr-aram-alarcon): Quicksand (geométrica redondeada, cercana a Artnoova,
// usada en encabezados/UI) + Work Sans (cuerpo de texto legible) + Parisienne
// (script elegante, cercana a Heiders Script, reservada SOLO para el
// tratamiento de firma del nombre de la doctora, nunca bloques de texto).
//
// Auto-alojadas localmente con `next/font/local` (archivos .woff2 de Google
// Fonts en `src/lib/fonts/`) para evitar el fallo en build de Vercel cuando
// Google Fonts responde con URLs sin extensión (`/l/font?kit=`) a
// `next/font/google`.
export const quicksand = localFont({
  src: "./fonts/quicksand-latin.woff2",
  weight: "500 700",
  style: "normal",
  variable: "--font-quicksand",
  display: "swap",
});

export const workSans = localFont({
  src: "./fonts/work-sans-latin.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-work-sans",
  display: "swap",
});

export const parisienne = localFont({
  src: "./fonts/parisienne-latin.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-parisienne",
  display: "swap",
});
