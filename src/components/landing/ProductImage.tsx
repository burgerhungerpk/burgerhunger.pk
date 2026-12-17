import Image from "next/image";
import { Placeholder } from "./Placeholder";

type ProductImageProps = {
  src?: string;
  alt: string;
  className?: string;
  aspect?: string;
  sizes?: string;
};

export function ProductImage({
  src,
  alt,
  className = "",
  aspect = "aspect-square",
  sizes = "(max-width: 640px) 50vw, 280px",
}: ProductImageProps) {
  if (!src) {
    return <Placeholder label={alt} aspect={aspect} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden ${aspect} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-contain" />
    </div>
  );
}
