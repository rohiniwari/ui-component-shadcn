import React from "react";

export function Checkbox({ checked, onChange, ...props }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      {...props}
      className="mr-2"
    />
  );
}
