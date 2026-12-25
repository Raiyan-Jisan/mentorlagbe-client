"use client";

import { useEffect, useState } from "react";
import { FiCheckCircle, FiShield } from "react-icons/fi";
import { apiRequest } from "@/lib/api";

export default function AuthVerifyCard({ expectedRole }) {
  const [state, setState] = useState({ loading: true, user: null, error: null });

  useEffect(() => {
    let active = true;

    async function verify() {
      try {
        const [meRes, roleRes] = await Promise.all([
          apiRequest("/api/users/me"),
          apiRequest(`/api/auth/verify-${expectedRole}`),
        ]);
        if (active) {
          setState({
            loading: false,
            user: meRes?.user || null,
            roleVerified: Boolean(roleRes?.ok),
            error: null,
          });
        }
      } catch (err) {
        if (active) {
          setState({
            loading: false,
            user: null,
            roleVerified: false,
            error: err?.message || "Could not reach Express API",
          });
        }
      }
    }

    verify();
    return () => {
      active = false;
    };
  }, [expectedRole]);

  if (state.loading) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-6 space-y-3">
        <div className="skeleton h-5 w-48 rounded-md" />
        <div className="skeleton h-4 w-72 rounded-md" />
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="rounded-2xl border border-warning/40 bg-warning/10 p-6">
        <div className="flex items-start gap-3">
          <FiShield className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
          <div>
            <h2 className="font-heading text-base font-bold text-base-content">
              API verification pending
            </h2>
            <p className="mt-1 text-sm text-base-content/75">{state.error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-success/35 bg-success/8 p-6">
      <div className="flex items-start gap-3">
        <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
        <div>
          <h2 className="font-heading text-base font-bold text-base-content">
            JWT and database role verified
          </h2>
          <p className="mt-1 text-sm text-base-content/75">
            Express verified your signed Better Auth JWT via JWKS and loaded{" "}
            <strong className="font-semibold">{state.user?.email}</strong> from
            MongoDB with role{" "}
            <span className="badge badge-sm badge-primary font-semibold">
              {state.user?.role}
            </span>{" "}
            and plan{" "}
            <span className="badge badge-sm badge-ghost font-semibold">
              {state.user?.plan}
            </span>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
