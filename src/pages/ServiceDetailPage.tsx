import { useParams } from "react-router-dom";
import { RouteFrame } from "@/components/RouteFrame";
import { getServiceBySlug } from "@/content/services";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  useDocumentTitle(service ? service.title : "Page Not Found");

  if (!service) {
    return <NotFoundPage />;
  }

  return (
    <RouteFrame
      kicker={`Service ${service.index}`}
      title={service.title}
    />
  );
}
