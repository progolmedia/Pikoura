import Image from "../ui/siteImage";
import { unwrapNextImageUrl } from "../../lib/imageUrl";

/** Websites whose pictures Next.js may resize. Anything else is shown as it is. */
const OPTIMIZED_HOSTS = ["firebasestorage.googleapis.com", "storage.googleapis.com"];

function canOptimize(src: string) {
  if (src.startsWith("/")) return true;
  try {
    return OPTIMIZED_HOSTS.includes(new URL(src).hostname);
  } catch {
    return false;
  }
}

interface Props {
  src: string;
  alt: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** A drop-in for next/image that shows pictures from any address. Fills its parent. */
export default function SiteImage({ src, alt, sizes, priority, className = "" }: Props) {
  const source = unwrapNextImageUrl(src);

  if (canOptimize(source)) {
    return (
      <Image src={source} alt={alt} fill sizes={sizes} priority={priority} className={className} />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={source}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`absolute inset-0 size-full ${className}`}
    />
  );
}