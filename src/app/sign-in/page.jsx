
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import toast from "react-hot-toast";
import { FiCheckCircle, FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import Logo from "@/app/components/Logo";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getSafeCallback = (raw) => {
  if (!raw || typeof raw !== "string") return "/dashboard";
  if (!raw.startsWith("/") || raw.startsWith("//")) return "/dashboard";
  return raw;
};

function SignInForm() {
  const searchParams = useSearchParams();
  const callbackUrl = getSafeCallback(searchParams.get("callbackUrl"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      toast.error("Enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    let navigating = false;

    try {
      const { error } = await authClient.signIn.email({
        email: cleanEmail,
        password,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password.");
        return;
      }

      toast.success("Signed in successfully.");

      navigating = true;
      window.location.assign(callbackUrl);
    } catch {
      toast.error("Network error while signing in.");
    } finally {
      if (!navigating) setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: callbackUrl,
      });

      if (error) {
        toast.error(error.message || "Google sign-in is unavailable right now.");
        setGoogleLoading(false);
      }
    } catch {
      toast.error("Could not start Google sign-in.");
      setGoogleLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid overflow-hidden rounded-3xl border border-base-300 bg-base-100 lg:grid-cols-5">
        <div className="hidden flex-col justify-between bg-[#1e1b4b] p-10 text-indigo-50 lg:col-span-2 lg:flex">
          <div>
            <Logo href="/" className="[&\_span]:text-white [&\_.text-primary]:text-amber-400" />

            <h1 className="mt-10 font-heading text-3xl font-extrabold leading-tight text-white">
              Welcome back to MentorLagbe
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-indigo-200">
              Sign in to access your personalized tuition dashboard, track
              applications, or manage your posted batches.
            </p>
          </div>

          <ul className="mt-10 space-y-4 text-sm text-indigo-100">
            <li className="flex items-start gap-3">
              <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <span>Automatic role-based redirect after sign in.</span>
            </li>

            <li className="flex items-start gap-3">
              <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <span>Protected JWT requests backed by database verification.</span>
            </li>
          </ul>
        </div>

        <div className="p-6 sm:p-10 lg:col-span-3">
          <div className="mb-7">
            <h2 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
              Sign in
            </h2>

            <p className="mt-1.5 text-sm text-base-content/70">
              New to MentorLagbe?{" "}
              <Link
                href="/sign-up"
                className="font-semibold text-primary hover:underline"
              >
                Create an account
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="signin-email"
                className="mb-1.5 block text-sm font-medium"
              >
                Email Address
              </label>

              <label className="input input-bordered flex w-full items-center gap-2.5 bg-base-100">
                <FiMail className="h-4 w-4 text-base-content/50 shrink-0" />

                <input
                  id="signin-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="grow"
                  required
                />
              </label>
            </div>

            <div>
              <label
                htmlFor="signin-password"
                className="mb-1.5 block text-sm font-medium"
              >
                Password
              </label>

              <label className="input input-bordered flex w-full items-center gap-2.5 bg-base-100">
                <FiLock className="h-4 w-4 text-base-content/50 shrink-0" />

                <input
                  id="signin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="grow"
                  minLength={6}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-base-content/55 hover:text-base-content"
                >
                  {showPassword ? (
                    <FiEyeOff className="h-4 w-4" />
                  ) : (
                    <FiEye className="h-4 w-4" />
                  )}
                </button>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading || googleLoading}
              className="btn btn-primary w-full font-semibold"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="divider my-6 text-xs text-base-content/55">
            or continue with
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading || googleLoading}
            className="btn btn-outline w-full gap-2.5 border-base-300 font-medium hover:bg-base-200 hover:text-base-content"
          >
            {googleLoading ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <FcGoogle className="h-5 w-5" />
            )}
            Continue with Google
          </button>
        </div>
      </div>
    </section>
  );
}

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-16">
          <div className="skeleton h-[460px] w-full rounded-3xl" />
        </div>
      }
    >
      <SignInForm />
    </Suspense>
  );
}
