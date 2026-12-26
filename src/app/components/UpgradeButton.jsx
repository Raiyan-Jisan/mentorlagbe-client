"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiRequest } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function UpgradeButton({ proRole, label, highlighted = false }) {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  // Ask the server for the real plan (the cached session can be stale after a payment)
  useEffect(() => {
    if (!user?.id) return;
    let active = true;
    apiRequest("/api/users/me")
      .then((res) => {
        if (active) setPlan(res?.user?.plan || "free");
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [user?.id]);

  const baseClass = `btn w-full font-semibold ${
    highlighted
      ? "btn-primary"
      : "btn-outline border-base-300 hover:border-primary hover:bg-primary/5 hover:text-primary"
  }`;

  const price = proRole === "tutor" ? "$15" : "$10";

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const res = await apiRequest("/api/payments/create-checkout-session", {
        method: "POST",
      });
      if (!res?.url) throw new Error("Could not start the checkout.");
      window.location.assign(res.url);
    } catch (err) {
      toast.error(err?.message || "Could not start the checkout.");
      setLoading(false);
    }
  };

  if (isPending) {
    return <div className="skeleton h-12 w-full rounded-xl" />;
  }

  if (!user) {
    return (
      <Link href="/sign-in?callbackUrl=%2Fpricing" className={baseClass}>
        Sign in to upgrade
      </Link>
    );
  }

  if (user.role === "admin") {
    return (
      <button type="button" className={baseClass} disabled>
        Not available for admins
      </button>
    );
  }

  if (user.role !== proRole) {
    return (
      <button type="button" className={baseClass} disabled>
        For {proRole}s only
      </button>
    );
  }

  if (plan === "pro") {
    return (
      <button type="button" className={baseClass} disabled>
        Your current plan
      </button>
    );
  }

  return (
    <button type="button" className={baseClass} onClick={handleUpgrade} disabled={loading}>
      {loading ? (
        <>
          <span className="loading loading-spinner loading-sm" /> Redirecting...
        </>
      ) : (
        `${label} (${price})`
      )}
    </button>
  );
}