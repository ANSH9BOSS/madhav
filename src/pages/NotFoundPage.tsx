import { Link } from "react-router-dom";
import { RouteFrame } from "@/components/RouteFrame";
import { ROUTES } from "@/config/routes";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function NotFoundPage() {
  useDocumentTitle("Page Not Found");

  return (
    <RouteFrame kicker="404" title="Page not found">
      <div className="mt-8">
        <Link
          to={ROUTES.home}
          className="inline-flex items-center text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-ink"
        >
          Return home
        </Link>
      </div>
    </RouteFrame>
  );
}
