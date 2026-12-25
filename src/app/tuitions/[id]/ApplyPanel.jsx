"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiCheckCircle, FiLock, FiSend, FiShield } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api";
import StatusBadge from "@/app/dashboard/components/StatusBadge";

export default function ApplyPanel({ tuitionId, tuitionTitle, monthlyFeeFormatted }) {
  const { data: session, isPending } = authClient.useSession();
  const [phone, setPhone] = useState("");
  const [preferredSchedule, setPreferredSchedule] = useState("");
  const [studentNote, setStudentNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [checkingExisting, setCheckingExisting] = useState(false);
  const [existingApp, setExistingApp] = useState(null);

  const user = session?.user;
  const role = user?.role || "student";

  useEffect(() => {
    if (!user || role !== "student") {
      setExistingApp(null);
      return;
    }

    let active = true;
    setCheckingExisting(true);
    apiRequest(`/api/applications/check/${tuitionId}`)
      .then((res) => {
        if (active && res?.applied && res.application) {
          setExistingApp(res.application);
        }
      })
      .catch(() => {
        // Ignore check failures gracefully; server still guards duplicates on submit
      })
      .finally(() => {
        if (active) setCheckingExisting(false);
      });

    return () => {
      active = false;
    };
  }, [user, role, tuitionId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanPhone = phone.trim();
    const cleanSchedule = preferredSchedule.trim();

    if (cleanPhone.length < 6) {
      toast.error("Enter a valid contact phone number.");
      return;
    }
    if (cleanSchedule.length < 3) {
      toast.error("Share your preferred days and time.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest("/api/applications", {
        method: "POST",
        body: {
          tuitionId,
          studentPhone: cleanPhone,
          preferredSchedule: cleanSchedule,
          studentNote: studentNote.trim(),
        },
      });
      toast.success("Application submitted!");
      setExistingApp(res?.application || { status: "pending" });
      setPhone("");
      setPreferredSchedule("");
      setStudentNote("");
    } catch (err) {
      toast.error(err?.message || "Could not submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-6 space-y-5">
      <div className="border-b border-base-200 pb-4">
        <p className="text-xs font-medium text-base-content/60">Monthly tuition fee</p>
        <p className="mt-1 font-heading text-3xl font-extrabold text-primary">
          {monthlyFeeFormatted}
        </p>
        <p className="mt-1 text-xs text-base-content/65">
          Apply directly to <span className="font-medium text-base-content">{tuitionTitle}</span>
        </p>
      </div>

      {isPending || checkingExisting ? (
        <div className="space-y-3" aria-busy="true">
          <div className="skeleton h-10 w-full rounded-lg" />
          <div className="skeleton h-10 w-full rounded-lg" />
          <div className="skeleton h-11 w-full rounded-lg" />
        </div>
      ) : !user ? (
        <div className="space-y-4">
          <div className="flex items-start gap-2.5 rounded-xl bg-base-200 p-4 text-sm text-base-content/75">
            <FiLock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>Sign in with a student account to apply for this tuition batch.</span>
          </div>
          <div className="grid gap-2.5">
            <Link
              href={`/sign-in?callbackUrl=/tuitions/${tuitionId}`}
              className="btn btn-primary w-full font-semibold"
            >
              Sign In to Apply
            </Link>
            <Link
              href="/sign-up"
              className="btn btn-outline w-full border-base-300 font-medium"
            >
              Create Student Account
            </Link>
          </div>
        </div>
      ) : role !== "student" ? (
        <div className="space-y-4">
          <div className="flex items-start gap-2.5 rounded-xl border border-warning/35 bg-warning/10 p-4 text-sm text-base-content/80">
            <FiShield className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
            <span>
              You are signed in as a <strong className="capitalize">{role}</strong>.
              Only student accounts can apply for tuition listings.
            </span>
          </div>
          <button
            type="button"
            disabled
            className="btn btn-disabled w-full font-semibold"
          >
            Apply Now (Students Only)
          </button>
        </div>
      ) : existingApp ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-success/35 bg-success/8 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-heading text-sm font-bold text-base-content">
                <FiCheckCircle className="h-4 w-4 text-success" />
                Already applied
              </span>
              <StatusBadge status={existingApp.status} />
            </div>
            <p className="text-xs leading-relaxed text-base-content/75">
              You have already submitted an application for this tuition batch.
              Track or cancel pending requests inside your student dashboard.
            </p>
          </div>
          <Link
            href="/dashboard/student/my-applications"
            className="btn btn-primary w-full font-semibold"
          >
            View My Applications
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="apply-phone" className="mb-1.5 block text-sm font-medium">
              Contact Phone
            </label>
            <input
              id="apply-phone"
              type="tel"
              placeholder="+880 1XXX-XXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input input-bordered w-full bg-base-100 text-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="apply-schedule" className="mb-1.5 block text-sm font-medium">
              Preferred Schedule
            </label>
            <input
              id="apply-schedule"
              type="text"
              placeholder="e.g. Sun, Tue, Thu at 5:00 PM"
              value={preferredSchedule}
              onChange={(e) => setPreferredSchedule(e.target.value)}
              className="input input-bordered w-full bg-base-100 text-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="apply-note" className="mb-1.5 block text-sm font-medium">
              Learning Note
            </label>
            <textarea
              id="apply-note"
              rows={3}
              placeholder="Mention your current class, weak chapters, or goals..."
              value={studentNote}
              onChange={(e) => setStudentNote(e.target.value)}
              className="textarea textarea-bordered w-full bg-base-100 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary w-full gap-2 font-semibold"
          >
            {submitting ? (
              <>
                <span className="loading loading-spinner loading-sm" />
                Submitting...
              </>
            ) : (
              <>
                <FiSend className="h-4 w-4" />
                Apply for Tuition
              </>
            )}
          </button>
          <p className="text-center text-xs text-base-content/55">
            Duplicate applications to the same tuition are blocked automatically.
          </p>
        </form>
      )}
    </div>
  );
}
