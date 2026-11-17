import { MapPin, ExternalLink } from "lucide-react";

interface MapFacadeProps {
  address: string;
  whatsapp: string;
  googleMapsUrl?: string;
  businessName?: string;
}

/**
 * Mapa de Google real e interactivo desde la primera carga (AGENTS.md §7,
 * decisión explícita del usuario 2026-09-24) — nunca pedir clic para "ver
 * el mapa".
 */
export default function MapFacade({ address, googleMapsUrl, businessName }: MapFacadeProps) {
  const query = businessName ? `${businessName}, ${address}` : address;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="relative h-[60vh] w-full bg-muted md:h-[70vh]">
      <iframe
        src={mapsEmbedUrl}
        className="h-full w-full border-0"
        referrerPolicy="no-referrer-when-downgrade"
        title="Ubicación del consultorio en Google Maps"
      />
      {googleMapsUrl && (
        <div className="absolute bottom-4 right-4 z-10 sm:bottom-6 sm:right-6">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-2xl bg-white/95 px-5 py-3 text-xs sm:text-sm font-semibold text-primary shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-white"
          >
            <MapPin size={16} className="text-primary shrink-0" aria-hidden="true" />
            <span>Ver Ficha en Google Maps</span>
            <ExternalLink size={14} className="opacity-70 shrink-0" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
