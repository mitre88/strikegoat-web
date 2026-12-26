import Image from "next/image";
import { APP_STORE_URL } from "../lib/appStore";

// Official App Store badge, linked to the listing.
// The artwork is 119.66407 x 40; the width follows the requested height.
export default function AppStoreBadge({ height = 52 }: { height?: number }) {
  return (
    <a
      href={APP_STORE_URL}
      aria-label="Download on the App Store"
      target="_blank"
      rel="noopener"
      className="inline-block shrink-0"
    >
      <Image
        src="/badge-en.svg"
        alt=""
        width={Math.round((119.66407 / 40) * height)}
        height={height}
        unoptimized
      />
    </a>
  );
}
