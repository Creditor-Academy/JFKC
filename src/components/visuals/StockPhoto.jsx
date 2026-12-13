import { photos } from '../../data/photos';

function srcSet(file, ext, widths) {
  return widths.map((width) => `/photos/${file}-${width}.${ext} ${width}w`).join(', ');
}

export function StockPhoto({
  name,
  alt,
  priority = false,
  overlay = false,
  className = '',
  sizes = '(min-width: 1024px) 480px, 100vw',
}) {
  const photo = photos[name];
  const label = alt || photo.alt;
  return (
    <div className={`relative aspect-[3/2] overflow-hidden bg-[#111827] ${className}`}>
      <picture>
        <source type="image/avif" srcSet={srcSet(photo.file, 'avif', photo.widths)} sizes={sizes} />
        <source type="image/webp" srcSet={srcSet(photo.file, 'webp', photo.widths)} sizes={sizes} />
        <img
          src={`/photos/${photo.file}-960.webp`}
          srcSet={srcSet(photo.file, 'webp', photo.widths)}
          sizes={sizes}
          alt={label}
          width={photo.width}
          height={photo.height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding={priority ? 'sync' : 'async'}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      {overlay ? (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0A0A12]/75 via-[#9a3412]/28 to-[#F97316]/30"
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
