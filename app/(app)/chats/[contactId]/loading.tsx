import { PageContent } from "@/components/layout/PageContent/PageContent";
import { PageLoading } from "@/components/layout/PageLoading/PageLoading";

/** This page has its own top bar, so this fills the whole page. */
export default function Loading() {
  return (
    <PageContent>
      <PageLoading />
    </PageContent>
  );
}
