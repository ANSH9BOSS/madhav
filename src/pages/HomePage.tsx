import { AboutStudioSection } from "@/components/AboutStudioSection";
import { CreativeProcessSection } from "@/components/CreativeProcessSection";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { ProjectInquirySection } from "@/components/ProjectInquirySection";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { ServicesShowcaseSection } from "@/components/ServicesShowcaseSection";
import { TrustedBySection } from "@/components/TrustedBySection";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function HomePage() {
  useDocumentTitle();

  return (
    <>
      <HeroSection />
      <AboutStudioSection />
      <ServicesShowcaseSection />
      <SelectedWorkSection />
      <CreativeProcessSection />
      <TrustedBySection />
      <ProjectInquirySection />
      <FooterSection />
    </>
  );
}
