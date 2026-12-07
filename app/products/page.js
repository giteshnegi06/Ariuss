import Site from "@/components/Site";
import Catalog from "./Catalog";

export const metadata = {
  description: "Ariuss CP fittings, bathroom vanities and LED mirror cabinets.",
};

export default function Products() {
  return (
    <Site page="products">
      <Catalog />
    </Site>
  );
}
