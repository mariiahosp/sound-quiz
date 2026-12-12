interface Option<T extends string | number | null> {
  value: T;
  label: string;
}

interface OptionGroupProps<T extends string | number | null> {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
}

export function OptionGroup<T extends string | number | null>({
  label,
  value,
  options,
  onChange,
}: OptionGroupProps<T>) {
  return (
    <fieldset className="setting">
      <legend>{label}</legend>
      <div className="options">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={String(option.value)}
              type="button"
              className={selected ? "chip chip-selected" : "chip"}
              aria-pressed={selected}
              onClick={() => onChange(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
