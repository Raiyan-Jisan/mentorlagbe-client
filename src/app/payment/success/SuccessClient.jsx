"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";
import { apiRequest } from "@/lib/api";

export default function SuccessClient() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const startedRef = useRef(false);

  const [state, setState] = useState(sessionId ? "verifying" : "missing");
  const [message, setMessage] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!sessionId || startedRef.current) return;
    startedRef.current = true;

    apiRequest("/api/payments/verify", { method: "POST", body: { sessionId } })
      .then((res) => {
        setMessage(res?.message || "Your Pro plan is now active.");
        setState("success");
      })
      .catch((err) => {
        setMessage(err?.message || "We could not verify your payment.");
        setState("failed");
      });
  }, [sessionId, attempt]);

  const retry = () => {
    startedRef.current = false;
    setState("verifying");
    setAttempt((value) => value + 1);
  };

  return (
    <section className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
      {state === "verifying" && (
        <>
          <span className="loading loading-spinner loading-lg text-primary" />
          <h1 className="mt-6 font-heading text-2xl font-bold text-base-content">
            Verifying your payment...
          </h1>
          <p className="mt-2 text-sm text-base-content/70">
            Please wait. We are confirming the payment with Stripe.
          </p>
        </>
      )}

      {state === "success" && (
        <>
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success">
            <FiCheckCircle className="h-8 w-8" />
          </span>
          <h1 className="mt-6 font-heading text-2xl font-bold text-base-content">
            Payment successful
          </h1>
          <p className="mt-2 text-sm text-base-content/70">{message}</p>
          <Link href="/dashboard" className="btn btn-primary mt-6">
            Go to Dashboard
          </Link>
        </>
      )}

      {(state === "failed" || state === "missing") && (
        <>
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-error/15 text-error">
            <FiAlertCircle className="h-8 w-8" />
          </span>
          <h1 className="mt-6 font-heading text-2xl font-bold text-base-content">
            Payment could not be confirmed
          </h1>
          <p className="mt-2 text-sm text-base-content/70">
            {state === "missing" ? "No payment session was found in the link." : message}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {state === "failed" && (
              <button type="button" className="btn btn-primary" onClick={retry}>
                Try again
              </button>
            )}
            <Link href="/pricing" className="btn btn-outline">
              Back to Pricing
            </Link>
          </div>
        </>
      )}
    </section>
  );
}