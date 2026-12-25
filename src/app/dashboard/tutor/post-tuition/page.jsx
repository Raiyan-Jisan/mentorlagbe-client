"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiAlertCircle, FiImage, FiSend } from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import { CLASS_LEVELS, TUITION_MODES, TUITION_SUBJECTS } from "@/lib/tuitions";
import DashboardSkeleton from "../../components/DashboardSkeleton";

const INITIAL_FORM = {
  title: "",
  subject: TUITION_SUBJECTS[0],
  classLevel: CLASS_LEVELS[2],
  mode: TUITION_MODES[0],
  location: "",
  monthlyFee: "",
  daysPerWeek: "3",
  bannerImage: "",
  description: "",
};

const isValidUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};

export default function PostTuitionPage() {
  const router = useRouter();
  const [form, setForm] = useState(INITIAL_FORM);
  const [quota, setQuota] = useState({ used: 0, limit: 2, loading: true });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest("/api/tuitions/mine")
      .then((res) => {
        if (active) {
          setQuota({
            used: res?.used ?? (res?.tuitions?.length || 0),
            limit: res?.limit ?? null,
            loading: false,
          });
        }
      })
      .catch(() => {
        if (active) setQuota((prev) => ({ ...prev, loading: false }));
      });
    return () => {
      active = false;
    };
  }, []);

  const limitReached = quota.limit !== null && quota.used >= quota.limit;

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (limitReached) {
      toast.error("Free plan limit reached. Upgrade to Pro for unlimited posts.");
      return;
    }

    if (form.title.trim().length < 5) {
      toast.error("Title must be at least 5 characters.");
      return;
    }
    if (form.location.trim().length < 2) {
      toast.error("Enter a location or online platform.");
      return;
    }
    const fee = Number(form.monthlyFee);
    if (!Number.isFinite(fee) || fee <= 0) {
      toast.error("Monthly fee must be a positive number.");
      return;
    }
    const days = Number(form.daysPerWeek);
    if (!Number.isInteger(days) || days < 1 || days > 7) {
      toast.error("Days per week must be between 1 and 7.");
      return;
    }
    if (!isValidUrl(form.bannerImage.trim())) {
      toast.error("Enter a valid http(s) banner image URL.");
      return;
    }
    if (form.description.trim().length < 20) {
      toast.error("Description must be at least 20 characters.");
      return;
    }

    setSubmitting(true);
    try {
      await apiRequest("/api/tuitions", {
        method: "POST",
        body: {
          title: form.title.trim(),
          subject: form.subject,
          classLevel: form.classLevel,
          mode: form.mode,
          location: form.location.trim(),
          monthlyFee: Math.round(fee),
          daysPerWeek: days,
          bannerImage: form.bannerImage.trim(),
          description: form.description.trim(),
        },
      });
      toast.success("Tuition submitted for admin approval!");
      router.push("/dashboard/tutor/my-tuitions");
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not create tuition.");
    } finally {
      setSubmitting(false);
    }
  };

  if (quota.loading) {
    return <DashboardSkeleton cards={0} rows={5} />;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
            Post a tuition
          </h1>
          <p className="mt-1 text-sm text-base-content/70">
            New listings start as <strong className="text-base-content">pending</strong>{" "}
            and appear publicly once approved by an admin.
          </p>
        </div>
        <span className="badge badge-ghost badge-md font-semibold self-start sm:self-auto">
          {quota.limit === null
            ? "Pro: Unlimited posts"
            : `Free plan: ${quota.used} / ${quota.limit} used`}
        </span>
      </div>

      {limitReached && (
        <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <FiAlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
            <div>
              <h2 className="font-heading text-sm font-bold text-base-content">
                Free tutor limit reached ({quota.used}/{quota.limit})
              </h2>
              <p className="mt-0.5 text-xs text-base-content/75">
                Upgrade to Pro Tutor ($15 one-time) for unlimited posts and a Verified badge.
              </p>
            </div>
          </div>
          <Link href="/pricing" className="btn btn-accent btn-sm px-5 font-semibold shrink-0">
            Upgrade Plan
          </Link>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-base-300 bg-base-100 p-6 space-y-5"
        noValidate
      >
        <div>
          <label htmlFor="tuition-title" className="mb-1.5 block text-sm font-medium">
            Tuition Title
          </label>
          <input
            id="tuition-title"
            type="text"
            placeholder="e.g. HSC Physics Mechanics & Electricity Batch"
            value={form.title}
            onChange={(e) => setField("title", e.target.value)}
            className="input input-bordered w-full bg-base-100"
            disabled={limitReached}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="tuition-subject" className="mb-1.5 block text-sm font-medium">
              Subject
            </label>
            <select
              id="tuition-subject"
              value={form.subject}
              onChange={(e) => setField("subject", e.target.value)}
              className="select select-bordered w-full bg-base-100"
              disabled={limitReached}
            >
              {TUITION_SUBJECTS.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="tuition-level" className="mb-1.5 block text-sm font-medium">
              Class Level
            </label>
            <select
              id="tuition-level"
              value={form.classLevel}
              onChange={(e) => setField("classLevel", e.target.value)}
              className="select select-bordered w-full bg-base-100"
              disabled={limitReached}
            >
              {CLASS_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="tuition-mode" className="mb-1.5 block text-sm font-medium">
              Mode
            </label>
            <select
              id="tuition-mode"
              value={form.mode}
              onChange={(e) => setField("mode", e.target.value)}
              className="select select-bordered w-full bg-base-100"
              disabled={limitReached}
            >
              {TUITION_MODES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-1">
            <label htmlFor="tuition-location" className="mb-1.5 block text-sm font-medium">
              {form.mode === "Online" ? "Platform" : "Location"}
            </label>
            <input
              id="tuition-location"
              type="text"
              placeholder={form.mode === "Online" ? "Zoom / Google Meet" : "Dhanmondi, Dhaka"}
              value={form.location}
              onChange={(e) => setField("location", e.target.value)}
              className="input input-bordered w-full bg-base-100"
              disabled={limitReached}
              required
            />
          </div>

          <div>
            <label htmlFor="tuition-fee" className="mb-1.5 block text-sm font-medium">
              Monthly Fee (BDT)
            </label>
            <input
              id="tuition-fee"
              type="number"
              min="1"
              placeholder="e.g. 5000"
              value={form.monthlyFee}
              onChange={(e) => setField("monthlyFee", e.target.value)}
              className="input input-bordered w-full bg-base-100"
              disabled={limitReached}
              required
            />
          </div>

          <div>
            <label htmlFor="tuition-days" className="mb-1.5 block text-sm font-medium">
              Days / Week
            </label>
            <select
              id="tuition-days"
              value={form.daysPerWeek}
              onChange={(e) => setField("daysPerWeek", e.target.value)}
              className="select select-bordered w-full bg-base-100"
              disabled={limitReached}
            >
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <option key={d} value={d}>
                  {d} {d === 1 ? "day" : "days"} / week
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="tuition-banner" className="mb-1.5 block text-sm font-medium">
            Banner Image URL{" "}
            <span className="text-xs font-normal text-base-content/55">
              (Direct ImgBB file upload arrives in Stage 6)
            </span>
          </label>
          <label className="input input-bordered flex w-full items-center gap-2.5 bg-base-100">
            <FiImage className="h-4 w-4 shrink-0 text-base-content/50" />
            <input
              id="tuition-banner"
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={form.bannerImage}
              onChange={(e) => setField("bannerImage", e.target.value)}
              className="grow"
              disabled={limitReached}
              required
            />
          </label>
          {isValidUrl(form.bannerImage.trim()) && (
            <div className="mt-3 overflow-hidden rounded-xl border border-base-300 bg-base-200 aspect-[16/7] max-w-md">
              <img
                src={form.bannerImage.trim()}
                alt="Banner preview"
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>

        <div>
          <label htmlFor="tuition-desc" className="mb-1.5 block text-sm font-medium">
            Description
          </label>
          <textarea
            id="tuition-desc"
            rows={4}
            placeholder="Describe syllabus coverage, batch size, mock exams, and teaching approach..."
            value={form.description}
            onChange={(e) => setField("description", e.target.value)}
            className="textarea textarea-bordered w-full bg-base-100"
            disabled={limitReached}
            required
          />
          <p className="mt-1 text-xs text-base-content/55">
            Minimum 20 characters ({form.description.trim().length}/20)
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <Link href="/dashboard/tutor/my-tuitions" className="btn btn-outline border-base-300 px-5">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting || limitReached}
            className="btn btn-primary gap-2 px-6 font-semibold"
          >
            {submitting ? (
              <>
                <span className="loading loading-spinner loading-sm" />
                Submitting...
              </>
            ) : (
              <>
                <FiSend className="h-4 w-4" />
                Submit for Approval
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
