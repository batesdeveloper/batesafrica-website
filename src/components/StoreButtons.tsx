import Image from "next/image";
import { findImage } from "@/lib/media";
import { Icon } from "./Icon";

/**
 * App store buttons. Uses the owner-supplied App Store badge and Google Play icon from
 * public/brand when present. The app is not in the stores yet, so the buttons don't link
 * anywhere and carry a "coming soon" note. Add the store links when the app is published.
 */
export function StoreButtons() {
  const appleBadge = findImage("brand/app-store-badge");
  const playIcon = findImage("brand/google-play-icon");

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span
          aria-disabled="true"
          className="inline-flex h-14 cursor-default items-center gap-3 rounded-[12px] bg-black px-4 text-white"
        >
          {playIcon ? (
            <Image src={playIcon} alt="" width={26} height={28} className="h-7 w-auto" />
          ) : (
            <Icon name="phone" className="size-6" />
          )}
          <span className="text-left leading-tight">
            <span className="block text-[11px] font-medium text-white/80">Coming soon on</span>
            <span className="block text-[18px] font-semibold">Google Play</span>
          </span>
        </span>
        {appleBadge ? (
          <span aria-disabled="true" className="inline-flex cursor-default">
            <Image
              src={appleBadge}
              alt="App Store, coming soon"
              width={184}
              height={56}
              className="h-14 w-auto"
            />
          </span>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex h-14 cursor-default items-center gap-3 rounded-[12px] bg-black px-4 text-white"
          >
            <Icon name="phone" className="size-6" />
            <span className="text-left leading-tight">
              <span className="block text-[11px] font-medium text-white/80">Coming soon on</span>
              <span className="block text-[18px] font-semibold">App Store</span>
            </span>
          </span>
        )}
      </div>
      <p className="mt-3 text-sm text-ink-muted">The Bates app is coming soon to both stores.</p>
    </div>
  );
}
