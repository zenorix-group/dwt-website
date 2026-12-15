import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { external, whatsappUrl } from "@/lib/contact";

/**
 * Floating WhatsApp button, bottom-right on every page.
 * Appears after the first screen so it never covers the hero buttons; hides while the mobile menu is open
 * (the menu panel sits above it in z-order).
 */
export function WhatsAppFloat() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl()}
      {...external}
      aria-label="Chat with DWT on WhatsApp"
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      className={`btn-fill group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] [--fill:#128c4a] shadow-[0_12px_28px_-8px_rgb(18_22_56/0.45)] transition-[opacity,transform] duration-300 ease-out-expo hover:scale-105 focus-visible:outline-offset-4 sm:right-6 sm:bottom-6 sm:size-16 motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="size-7 sm:size-8" color="#ffffff" />
    </a>
  );
}
