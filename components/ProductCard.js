import { CATEGORIES } from "@/lib/data";
import { shortName } from "@/lib/site";
import { pic } from "@/lib/catalog-core";

export default function ProductCard({ p, className = "" }) {
  const label = `${p.series} ${p.name}`;
  return (
    <button className={`card fx ${className}`.trim()} data-product={p.id} data-cursor="View" aria-label={label}>
      <div className="card__im">
        <img src={pic(p.img, p.image, 900)} alt={label} loading="lazy" />
        {p.badge ? <span className="badge">{p.badge}</span> : null}
      </div>
      <div className="card__n">
        <span>{p.series} {shortName(p)}</span>
        <small>{CATEGORIES[p.cat]?.short}</small>
      </div>
    </button>
  );
}
