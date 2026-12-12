/**
 * Yoca — spam honeypot field.
 * Invisible and unreachable for people (off-screen, aria-hidden, no tab stop,
 * no autofill); form-filling bots find it and type into it. The value travels
 * as `website` and any content makes the API drop the submission silently.
 */

interface HoneypotProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
}

export default function Honeypot({ id, value, onChange }: HoneypotProps) {
  return (
    <div
      aria-hidden="true"
      // Visually hidden without an off-screen offset: in RTL pages (Arabic) a
      // left:-10000px box extends the scrollable area and the page could be
      // scrolled ~10 000 px sideways.
      style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}
    >
      <label htmlFor={id}>Homepage</label>
      <input
        id={id}
        name="homepage"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
