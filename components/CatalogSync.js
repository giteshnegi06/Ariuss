"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { applyCatalog, LIVE } from "@/lib/catalog-core";
import { onContent } from "@/lib/live";

/* Keeps the browser's copy of the catalogue identical to what the server rendered, and refreshes the
   page in place when the admin changes products, categories, hero slides, settings or dealers.
   router.refresh() re-renders the page on the server with the new data; React swaps only what changed,
   so scroll position, open menus and the search stay as they are. */
export default function CatalogSync({ data }) {
  const router = useRouter();

  // Before anything below renders (search, drawer and product list read these objects)
  if (data && data.version !== LIVE.version) applyCatalog(data);

  useEffect(() => {
    let later;
    const off = onContent(() => {
      router.refresh();
      // Hosts that run several copies of the API can answer the first refresh from a copy that hasn't
      // seen the change yet; one more look a few seconds later catches it.
      clearTimeout(later);
      later = setTimeout(() => router.refresh(), 6000);
    });
    return () => { off(); clearTimeout(later); };
  }, [router]);

  // New cards / panels animate in like the rest of the page, and the pinned rail re-measures
  useEffect(() => {
    const RT = window.ARIUSS_RT;
    RT?.watch?.();
    RT?.remeasure?.();
  }, [data?.version]);

  return null;
}
