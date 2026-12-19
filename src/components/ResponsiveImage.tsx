interface ResponsiveImageProps {
  baseName: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
}

export function ResponsiveImage({
  baseName,
  alt,
  width,
  height,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = '',
  priority = false,
}: ResponsiveImageProps) {
  return (
    <picture className="block h-full w-full">
      <source
        type="image/avif"
        srcSet={`/images/${baseName}-640.avif 640w, /images/${baseName}-1024.avif 1024w, /images/${baseName}-1440.avif 1440w`}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={`/images/${baseName}-640.webp 640w, /images/${baseName}-1024.webp 1024w, /images/${baseName}-1440.webp 1440w`}
        sizes={sizes}
      />
      <img
        src={`/images/${baseName}-1024.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={className}
      />
    </picture>
  );
}
