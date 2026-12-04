import Image from "next/image";

type BrandImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  /** Intrinsic width. Omit to fill a sized parent. */
  width?: number;
  /** Intrinsic height. Defaults to `width` when only width is known. */
  height?: number;
};

/**
 * Guide image. SVGs and remote URLs skip the optimizer; raster files in
 * `public` go through `next/image` with `sizes`.
 */
export function BrandImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  width,
  height,
}: BrandImageProps) {
  const unoptimized = /\.svg(?:$|\?)/i.test(src) || /^https?:\/\//i.test(src);

  if (width != null) {
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height ?? width}
        sizes={sizes}
        unoptimized={unoptimized}
        className={className}
      />
    );
  }

  return (
    <span className="brand-image-frame">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={unoptimized}
        className={className}
      />
    </span>
  );
}
