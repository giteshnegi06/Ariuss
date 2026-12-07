import { Fragment } from "react";

/* Word-by-word reveal heading.
   `lines` is an array of strings; each line break becomes a <br>.
   Renders the same markup the original site produced at runtime:
   <span class="w"><span style="transition-delay:0.07s">word</span></span> */
export default function Split({ as: Tag = "h2", className = "", lines, style, id }) {
  let k = 0;
  const arr = Array.isArray(lines) ? lines : [lines];
  return (
    <Tag className={`${className} split`.trim()} data-split="" style={style} id={id}>
      {arr.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.trim().split(/\s+/).filter(Boolean).map((w, wi) => (
            <Fragment key={wi}>
              {wi > 0 && " "}
              <span className="w"><span style={{ transitionDelay: `${(k++ * 0.07).toFixed(2)}s` }}>{w}</span></span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Tag>
  );
}
