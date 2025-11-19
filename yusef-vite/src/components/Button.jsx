// src/components/Button.jsx
import React from "react";

function Button({ text, onClick }) {
  return (
    <button 
      onClick={onClick}
      style={{
        backgroundColor: "#4CAF50",
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "5px",
        cursor: "pointer",
        fontSize: "16px"
      }}
    >
      {text}
    </button>
  );
}

export default Button;
