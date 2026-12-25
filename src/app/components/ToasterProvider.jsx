"use client";

import { Toaster } from "react-hot-toast";

export default function ToasterProvider() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3800,
        style: {
          borderRadius: "0.75rem",
          border: "1px solid var(--color-base-300)",
          background: "var(--color-base-100)",
          color: "var(--color-base-content)",
          fontSize: "0.9rem",
          fontWeight: 500,
        },
        success: {
          iconTheme: {
            primary: "#059669",
            secondary: "#ffffff",
          },
        },
        error: {
          iconTheme: {
            primary: "#dc2626",
            secondary: "#ffffff",
          },
        },
      }}
    />
  );
}
