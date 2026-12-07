import Header from "./Header";
import Footer from "./Footer";
import Runtime from "./Runtime";
import DealersFlag from "./DealersFlag";

/* Page shell: header, page content, footer + overlays, and the motion runtime. */
export default function Site({ page, children }) {
  return (
    <>
      <Header page={page} />
      <main>{children}</main>
      <Footer />
      <Runtime />
      <DealersFlag />
    </>
  );
}
