export default function DisponibleToggle({ value, onChange }) {
  return (
    <button
      type="button"
      className={`disponible-switch ${value ? "disponible-si" : "disponible-no"}`}
      onClick={() => onChange(!value)}
      aria-pressed={value}
    >
      <span className="disponible-switch-track">
        <span className="disponible-switch-knob" />
      </span>
      <span className="disponible-switch-label">
        {value ? "Disponible" : "No Disponible"}
      </span>
    </button>
  );
}
