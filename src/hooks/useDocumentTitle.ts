import { useEffect } from "react";
import { formatDocumentTitle } from "@/config/site";

export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    document.title = formatDocumentTitle(title);
  }, [title]);
}
