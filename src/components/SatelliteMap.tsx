import { RESTAURANT_INFO } from '../data/restaurantConfig';

interface SatelliteMapProps {
  heightClassName?: string;
  title?: string;
  className?: string;
}

export function SatelliteMap({
  heightClassName = 'h-[320px] sm:h-[360px]',
  title = 'Satellite Map of Jess Family Restaurant, Verna, Cortalim, Goa',
  className = '',
}: SatelliteMapProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-[#DFD5C2] dark:border-[#2D3731] bg-[#ECE4D4] dark:bg-[#191F1B] ${className}`}
    >
      <iframe
        src={RESTAURANT_INFO.mapEmbedUrl}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className={`w-full block border-0 ${heightClassName}`}
      />
    </div>
  );
}
