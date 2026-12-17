// Google Maps embed — no API key required.
//
// Pinned to the office street address. To move the pin, change MAP_QUERY.

const MAP_QUERY = '104 East 3rd Street, North Vancouver, BC V7L 1E6';
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&output=embed`;

// `className` controls the size — pass a height utility, e.g. "h-64" or "h-full".
export default function OfficeMap({ className = 'h-72' }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-hairline ${className}`}>
      <iframe
        title="Our office location"
        src={MAP_SRC}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full block"
        style={{ border: 0 }}
      />
    </div>
  );
}
