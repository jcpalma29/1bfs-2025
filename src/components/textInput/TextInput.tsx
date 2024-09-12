import React from "react";

type InputProps = {
  label?: string;
  style?: React.CSSProperties;
  onChange?: React.ChangeEventHandler<HTMLInputElement> | undefined;
  value?: string;
};

const TextInput = ({ label, style, onChange, value }: InputProps) => {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {label && <span style={{}}>label</span>}
      <input
        type="email"
        value={value}
        placeholder="Enter your email"
        style={style}
        onChange={onChange}
      />
    </div>
  );
};

export default TextInput;
