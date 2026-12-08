import styles from "./tools.module.css";

type Props = {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  /** Decimal for times; whole numbers for hits. */
  decimal?: boolean;
  wide?: boolean;
};

/** A labelled number box. Kept as text so a half-typed "12." isn't wiped. */
export function NumberField({ label, hint, value, onChange, decimal = false, wide = false }: Props) {
  return (
    <label className={`${styles.field} ${wide ? styles.wide : ""}`}>
      <span>{label} {hint && <small>{hint}</small>}</span>
      <input
        inputMode={decimal ? "decimal" : "numeric"}
        pattern={decimal ? "[0-9]*[.,]?[0-9]*" : "[0-9]*"}
        autoComplete="off"
        value={value}
        placeholder="0"
        onChange={(e) => onChange(e.target.value.replace(",", ".").replace(decimal ? /[^0-9.]/g : /[^0-9]/g, ""))}
      />
    </label>
  );
}

export const num = (s: string) => {
  const n = Number.parseFloat(s);
  return Number.isFinite(n) ? n : 0;
};
