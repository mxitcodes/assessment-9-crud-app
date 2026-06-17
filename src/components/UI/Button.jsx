import React from 'react';

const Button = ({ children, variant = 'primary', onClick, type = 'button', disabled = false, className = '' }) => {
  return (
    <button
      type={type}
      className={`base-button ${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
