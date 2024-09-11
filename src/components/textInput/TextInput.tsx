import React from "react";

type InputProps = {
  label?: string;
  style?: React.CSSProperties;
};

const TextInput = ({ label, style }: InputProps) => {

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {label && <span style={{}}>label</span>}
      <input type="email" placeholder="Enter your email" style={style} />
    </div>
  );
};

export default TextInput;
