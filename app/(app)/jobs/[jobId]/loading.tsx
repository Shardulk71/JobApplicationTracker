import { PageContent } from "@/components/layout/PageContent/PageContent";
import { PageLoading } from "@/components/layout/PageLoading/PageLoading";

/** Job pages have their own top bar, so this fills the whole page. */
export default function Loading() {
  return (
    <PageContent>
      <PageLoading />
    </PageContent>
  );
}
