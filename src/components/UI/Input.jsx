import React, { forwardRef } from 'react';

const Input = forwardRef(({ label, id, type = 'text', value, onChange, placeholder, required = false }, ref) => {
  return (
    <div className="form-group">
      {label && <label htmlFor={id}>{label}</label>}
      <input
        ref={ref}
        id={id}
        type={type}
        className="base-input"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
