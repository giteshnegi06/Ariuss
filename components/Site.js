import Header from "./Header";
import Footer from "./Footer";
import Runtime from "./Runtime";
import DealersFlag from "./DealersFlag";
import CatalogSync from "./CatalogSync";
import { getCatalog } from "@/lib/catalog";

/* Page shell: header, page content, footer + overlays, and the motion runtime.
   The catalogue is loaded from the API first, so everything below renders the admin's latest data. */
export default async function Site({ page, children }) {
  const data = await getCatalog();
  return (
    <>
      <CatalogSync data={data} />
      <Header page={page} />
      <main>{children}</main>
      <Footer />
      <Runtime />
      <DealersFlag />
    </>
  );
}
