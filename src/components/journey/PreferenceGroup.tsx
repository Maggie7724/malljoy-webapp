interface PreferenceGroupProps {
  name: string;
  number: string;
  title: string;
  hint?: string;
  options: readonly string[];
  selected: string[];
  multiple?: boolean;
  onChange: (values: string[]) => void;
}

/** 原生表单控件支持键盘与屏幕阅读器，整个标签都是触控区域。 */
export default function PreferenceGroup({
  name,
  number,
  title,
  hint,
  options,
  selected,
  multiple = false,
  onChange,
}: PreferenceGroupProps) {
  return (
    <fieldset className="preference-group">
      <legend>
        <span>{number}</span>
        {title}
      </legend>
      {hint && <p className="preference-hint">{hint}</p>}
      <div className="preference-options">
        {options.map((option) => (
          <label
            className={`preference-choice ${selected.includes(option) ? "selected" : ""}`}
            key={option}
          >
            <input
              type={multiple ? "checkbox" : "radio"}
              name={name}
              value={option}
              checked={selected.includes(option)}
              onChange={() =>
                onChange(
                  multiple
                    ? selected.includes(option)
                      ? selected.filter((value) => value !== option)
                      : [...selected, option]
                    : [option],
                )
              }
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
