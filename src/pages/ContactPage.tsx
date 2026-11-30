import { RouteFrame } from "@/components/RouteFrame";
import { BUSINESS_INFO } from "@/content/business";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function ContactPage() {
  useDocumentTitle("Contact");
  return <RouteFrame kicker={BUSINESS_INFO.name} title="Contact" />;
}
