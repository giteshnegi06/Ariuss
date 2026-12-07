import Site from "@/components/Site";
import Catalog from "./Catalog";
import { getCatalog } from "@/lib/catalog";
import { LIVE } from "@/lib/catalog-core";

export const metadata = {
  description: "Ariuss CP fittings, bathroom vanities and LED mirror cabinets.",
};

export default async function Products() {
  await getCatalog();
  return (
    <Site page="products">
      <Catalog version={LIVE.version} />
    </Site>
  );
}
