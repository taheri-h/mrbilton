import { Footer, TopBar } from "@/components/SiteChrome";
import { LibraryGate } from "@/components/LibraryGate";
import { libraryItems } from "@/lib/site-data";

export default function LibraryPage() {
  return (
    <>
      <div className="glow" aria-hidden="true" />
      <TopBar />
      <main id="main-content" className="wrap library-page">
        <LibraryGate items={libraryItems} />
      </main>
      <Footer />
    </>
  );
}
