"use client";

import { useEffect } from "react";
import { FiAlertTriangle, FiX } from "react-icons/fi";

export default function ConfirmModal({
  open,
  title = "Confirm action",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "error",
  loading = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !loading) onCancel?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, loading, onCancel]);

  if (!open) return null;

  const confirmBtnClass =
    variant === "primary"
      ? "btn-primary"
      : variant === "success"
        ? "btn-success"
        : "btn-error";

  const iconBgClass =
    variant === "primary"
      ? "bg-primary/10 text-primary"
      : variant === "success"
        ? "bg-success/12 text-success"
        : "bg-error/12 text-error";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs"
        onClick={() => !loading && onCancel?.()}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-base-300 bg-base-100 p-6 shadow-2xl">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          aria-label="Close dialog"
          className="btn btn-ghost btn-square btn-sm absolute right-4 top-4"
        >
          <FiX className="h-4 w-4" />
        </button>

        <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${iconBgClass}`}>
          <FiAlertTriangle className="h-6 w-6" />
        </div>

        <h2
          id="confirm-modal-title"
          className="font-heading text-xl font-bold text-base-content"
        >
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-base-content/75">
          {message}
        </p>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="btn btn-outline border-base-300 px-5 font-medium"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`btn px-5 font-semibold ${confirmBtnClass}`}
          >
            {loading ? (
              <>
                <span className="loading loading-spinner loading-sm" />
                Working...
              </>
            ) : (
              confirmLabel
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
