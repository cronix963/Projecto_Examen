import { useState } from "react";

export function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  mostrarContador = true,
}) {
  const [clicks, setClicks] = useState(0);

  const styles = {
    primary: { backgroundColor: "#2563eb", color: "#ffffff" },
    secondary: { backgroundColor: "#e5e7eb", color: "#111827" },
  };

  function handleClick(event) {
    setClicks((prev) => prev + 1);
    if (onClick) {
      onClick(event, clicks + 1);
    }
  }

  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "10px 18px",
        borderRadius: "6px",
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        ...styles[variant],
      }}
    >
      <span>{children}</span>
      {mostrarContador && (
        <span
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.2)",
            padding: "2px 7px",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          {clicks}
        </span>
      )}
    </button>
  );
}

export default Button;