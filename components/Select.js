/* Site-styled dropdown. Renders a real <select> (kept for validation and form data)
   plus the button the user sees; lib/select.js wires up the custom list. */
export default function Select({ children, className = "", ...props }) {
  return (
    <div className="cs">
      <select {...props} className={`cs__native ${className}`.trim()} tabIndex={-1} aria-hidden="true">{children}</select>
      <button type="button" className="cs__btn">
        <span className="cs__v"></span>
        <svg viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M1 1l5 5 5-5" /></svg>
      </button>
    </div>
  );
}
