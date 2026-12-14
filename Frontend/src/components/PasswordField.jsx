import { forwardRef, useState } from "react";

// Password input with a show/hide toggle. Works with react-hook-form's register()
const PasswordField = forwardRef(function PasswordField(
  { label, id, error, hint, autoComplete, placeholder, ...rest },
  ref
) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="password-wrap">
        <input
          id={id}
          ref={ref}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={!!error}
          {...rest}
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {error ? (
        <span className="field-error">{error.message}</span>
      ) : (
        hint && <span className="field-hint">{hint}</span>
      )}
    </div>
  );
});

export default PasswordField;
