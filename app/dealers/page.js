import Site from "@/components/Site";
import Split from "@/components/Split";
import { Arrow } from "@/components/Icons";
import DealersList from "./DealersList";

export const metadata = {
  title: "Our Dealers — Ariuss",
  description: "Find an Ariuss outlet near you and see the range in person.",
};

export default function Dealers() {
  return (
    <Site page="dealers">
      <section className="ph ph--s">
        <img data-par=".5" src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=2200&q=72" alt="" />
        <div className="px">
          <Split as="h1" className="h1" lines="Our Dealers" />
          <p className="fx" id="dlrLead" style={{ margin: 0, maxWidth: 340 }}>Visit an Ariuss outlet to see and touch the range before you buy.</p>
        </div>
      </section>

      <section className="sec--s px">
        <DealersList />
      </section>

      <section className="band" style={{ height: "70svh" }}>
        <img data-par="1.2" src="https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=2200&q=72" alt="" loading="lazy" />
        <div className="px">
          <Split className="h2" lines="No outlet in your city yet?" />
          <a href="/franchise#apply" className="btn btn--white fx" style={{ marginTop: 30 }}>Open an Ariuss outlet <Arrow /></a>
        </div>
      </section>
    </Site>
  );
}
