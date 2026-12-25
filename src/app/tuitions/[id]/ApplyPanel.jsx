"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiLock, FiSend, FiShield } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api";

export default function ApplyPanel({ tuitionId, tuitionTitle, monthlyFeeFormatted }) {
  const { data: session, isPending } = authClient.useSession();
  const [phone, setPhone] = useState("");
  const [preferredSchedule, setPreferredSchedule] = useState("");
  const [studentNote, setStudentNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const user = session?.user;
  const role = user?.role || "student";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phone.trim() || phone.trim().length < 6) {
      toast.error("Enter a valid contact phone number.");
      return;
    }
    if (!preferredSchedule.trim()) {
      toast.error("Share your preferred days and time.");
      return;
    }

    setSubmitting(true);
    try {
      await apiRequest("/api/applications", {
        method: "POST",
        body: {
          tuitionId,
          studentPhone: phone.trim(),
          preferredSchedule: preferredSchedule.trim(),
          studentNote: studentNote.trim(),
        },
      });
      toast.success("Application submitted!");
      setPhone("");
      setPreferredSchedule("");
      setStudentNote("");
    } catch (err) {
      if (err?.status === 404) {
        toast.error("Application submission connects in Stage 4.");
      } else {
        toast.error(err?.message || "Could not submit application.");
      }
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

      {isPending ? (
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
