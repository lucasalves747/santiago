import { useEffect, type ReactNode } from "react";
import { useLocation } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { getUtm } from "@/lib/tracking";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function SiteLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [hash] = useHashLocation();

  useEffect(() => {
    getUtm();
  }, [location]);

  useEffect(() => {
    if (hash !== "/") document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location, hash]);

  return (
    <div className="min-h-screen bg-ink text-cream">
      <div className="grain" aria-hidden="true" />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
