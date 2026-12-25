import Link from "next/link";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import Logo from "./Logo";

function XLogo({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-base-content/70">
              Verified home and online tuition batches across Bangladesh,
              built to connect dedicated tutors with motivated students.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MentorLagbe on X"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-300 text-base-content/75 transition-colors hover:border-primary hover:text-primary"
              >
                <XLogo className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MentorLagbe on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-300 text-base-content/75 transition-colors hover:border-primary hover:text-primary"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MentorLagbe on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-300 text-base-content/75 transition-colors hover:border-primary hover:text-primary"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MentorLagbe on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-300 text-base-content/75 transition-colors hover:border-primary hover:text-primary"
              >
                <FaYoutube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold text-base-content">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-base-content/70">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/tuitions" className="hover:text-primary transition-colors">
                  Browse Tuitions
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-primary transition-colors">
                  Pricing &amp; Pro Plans
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-primary transition-colors">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold text-base-content">
              Accounts
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-base-content/70">
              <li>
                <Link href="/sign-up" className="hover:text-primary transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="/sign-in" className="hover:text-primary transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/dashboard/student" className="hover:text-primary transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link href="/dashboard/tutor" className="hover:text-primary transition-colors">
                  Tutor Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold text-base-content">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-base-content/70">
              <li className="flex items-start gap-2.5">
                <FiMail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>support@mentorlagbe.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FiPhone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>+880 1700-000000</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>Dhanmondi 27, Dhaka 1209, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-base-300 pt-6 text-xs text-base-content/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} MentorLagbe. All rights reserved.</p>
          <p>Built for students, tutors, and lifelong mentors.</p>
        </div>
      </div>
    </footer>
  );
}
