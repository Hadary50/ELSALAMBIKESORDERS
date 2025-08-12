import { useEffect } from "react";

export default function Toast({ message, show, onClose }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 1500);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 80,
        right: 20,
        background: "#222",
        color: "#fff",
        padding: "10px 16px",
        borderRadius: 6,
        boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
        zIndex: 2000,
        minWidth: 180,
      }}
    >
      {message}
    </div>
  );
}
