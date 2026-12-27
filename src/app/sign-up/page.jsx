"use client";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  FiBookOpen,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import Logo from "@/app/components/Logo";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2) {
      toast.error("Full name must be at least 2 characters.");
      return;
    }

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      toast.error("Enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (role !== "student" && role !== "tutor") {
      toast.error("Choose Student or Tutor as your account role.");
      return;
    }

    setLoading(true);
    let navigating = false;

    try {
      const { error } = await authClient.signUp.email({
        name: cleanName,
        email: cleanEmail,
        password,
        role,
      });

      if (error) {
        toast.error(error.message || "Could not create account.");
        return;
      }

      toast.success("Account created. Welcome to MentorLagbe!");

      navigating = true;
      window.location.assign(`/dashboard/${role}`);
    } catch {
      toast.error("Network error while creating your account.");
    } finally {
      if (!navigating) {
        setLoading(false);
      }
    }
  };

  const handleGoogleSignUp = async () => {
    setGoogleLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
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
            <Logo
              href="/"
              className="[&_span]:text-white [&_.text-primary]:text-amber-400"
            />

            <h1 className="mt-10 font-heading text-3xl font-extrabold leading-tight text-white">
              Start learning or teaching with clarity
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-indigo-200">
              Create a free student or tutor account in seconds. Admins approve
              listings and monitor platform quality.
            </p>
          </div>

          <ul className="mt-10 space-y-4 text-sm text-indigo-100">
            <li className="flex items-start gap-3">
              <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <span>
                Every new account starts on the Free plan automatically.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <span>
                Students apply to verified batches and track status live.
              </span>
            </li>

            <li className="flex items-start gap-3">
              <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <span>
                Tutors post up to 2 free tuitions or upgrade anytime.
              </span>
            </li>
          </ul>
        </div>

        <div className="p-6 sm:p-10 lg:col-span-3">
          <div className="mb-7">
            <h2 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
              Create your account
            </h2>

            <p className="mt-1.5 text-sm text-base-content/70">
              Already registered?{" "}
              <Link
                href="/sign-in"
                className="font-semibold text-primary hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label className="mb-2 block text-sm font-semibold text-base-content">
                I am joining as a
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("student")}
                  aria-pressed={role === "student"}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    role === "student"
                      ? "border-primary bg-primary/8 text-base-content"
                      : "border-base-300 bg-base-100 text-base-content/75 hover:border-primary/40"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      role === "student"
                        ? "bg-primary text-primary-content"
                        : "bg-base-200 text-base-content/70"
                    }`}
                  >
                    <FiBookOpen className="h-4 w-4" />
                  </span>

                  <span>
                    <span className="block font-heading text-sm font-bold">
                      Student
                    </span>
                    <span className="block text-xs text-base-content/65">
                      Find &amp; apply to tuitions
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole("tutor")}
                  aria-pressed={role === "tutor"}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    role === "tutor"
                      ? "border-primary bg-primary/8 text-base-content"
                      : "border-base-300 bg-base-100 text-base-content/75 hover:border-primary/40"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      role === "tutor"
                        ? "bg-primary text-primary-content"
                        : "bg-base-200 text-base-content/70"
                    }`}
                  >
                    <FiUsers className="h-4 w-4" />
                  </span>

                  <span>
                    <span className="block font-heading text-sm font-bold">
                      Tutor
                    </span>
                    <span className="block text-xs text-base-content/65">
                      Post batches &amp; teach
                    </span>
                  </span>
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="signup-name"
                className="mb-1.5 block text-sm font-medium"
              >
                Full Name
              </label>

              <label className="input input-bordered flex w-full items-center gap-2.5 bg-base-100">
                <FiUser className="h-4 w-4 text-base-content/50 shrink-0" />

                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Tanvir Hasan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="grow"
                  required
                />
              </label>
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-sm font-medium"
              >
                Email Address
              </label>

              <label className="input input-bordered flex w-full items-center gap-2.5 bg-base-100">
                <FiMail className="h-4 w-4 text-base-content/50 shrink-0" />

                <input
                  id="signup-email"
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
                htmlFor="signup-password"
                className="mb-1.5 block text-sm font-medium"
              >
                Password
              </label>

              <label className="input input-bordered flex w-full items-center gap-2.5 bg-base-100">
                <FiLock className="h-4 w-4 text-base-content/50 shrink-0" />

                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Minimum 6 characters"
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
                  Creating account...
                </>
              ) : (
                `Create ${role === "tutor" ? "Tutor" : "Student"} Account`
              )}
            </button>
          </form>

          <div className="divider my-6 text-xs text-base-content/55">
            or continue with
          </div>

          <button
            type="button"
            onClick={handleGoogleSignUp}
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

          <p className="mt-3 text-center text-xs text-base-content/60">
            Google sign-ups default to a free Student account.
          </p>
        </div>
      </div>
    </section>
  );
}
