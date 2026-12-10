import type { ReactNode } from "react";
import { ParticleCanvas } from "@/components/ParticleCanvas";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EmailPopup } from "@/components/EmailPopup";

export const SiteLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen relative overflow-x-hidden bg-background text-foreground">
      <ParticleCanvas />
      <div className="relative z-10">
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
      <EmailPopup />
    </div>
  );
};
