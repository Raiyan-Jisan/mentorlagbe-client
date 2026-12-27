"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FiGrid,
  FiLogOut,
  FiMenu,
  FiUser,
  FiX,
} from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Avatar from "./Avatar";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/tuitions", label: "Browse Tuitions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#how-it-works", label: "How It Works" },
];

const ROLE_STYLES = {
  admin: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  tutor: "bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30",
  student: "bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25",
};

const formatRole = (role) => {
  if (!role) return "Student";
  return role.charAt(0).toUpperCase() + role.slice(1);
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [scrollingToHowItWorks, setScrollingToHowItWorks] = useState(false);

  const user = session?.user;
  const userRole = user?.role || "student";
  const dashboardHref = `/dashboard/${userRole}`;

  useEffect(() => {
    if (!scrollingToHowItWorks || pathname !== "/") return;

    const scrollToSection = () => {
      const section = document.getElementById("how-it-works");
      if (!section) return false;

      section.scrollIntoView({ behavior: "smooth", block: "start" });
      setScrollingToHowItWorks(false);
      return true;
    };

    if (scrollToSection()) return;

    const observer = new MutationObserver(() => {
      if (scrollToSection()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [pathname, scrollingToHowItWorks]);

  const handleHowItWorksClick = (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    setScrollingToHowItWorks(true);
    if (pathname !== "/") {
      router.push("/", { scroll: false });
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await authClient.signOut();
      toast.success("Signed out");
      setMobileOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Could not sign out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-base-300/80 bg-base-100/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Logo />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-base-content/75 hover:bg-base-200 hover:text-base-content"
                }`}
                onClick={
                  link.href === "/#how-it-works"
                    ? handleHowItWorksClick
                    : undefined
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {/* Session loading skeleton (prevents auth flash on reload) */}
          {isPending ? (
            <div className="hidden items-center gap-2.5 sm:flex" aria-label="Loading account">
              <div className="skeleton h-8 w-8 rounded-full" />
              <div className="skeleton h-4 w-24 rounded-md" />
            </div>
          ) : user ? (
            <div className="hidden items-center gap-2.5 md:flex">
              <div className="dropdown dropdown-end">
                <button
                  type="button"
                  tabIndex={0}
                  className="flex items-center gap-2.5 rounded-xl border border-base-300 bg-base-100 py-1 pl-1.5 pr-3 transition-colors hover:border-primary/40"
                >
                  <Avatar src={user.image} name={user.name} size="sm" />
                  <div className="text-left leading-tight">
                    <p className="max-w-[130px] truncate text-sm font-semibold text-base-content">
                      {user.name || "Member"}
                    </p>
                    <span
                      className={`mt-0.5 inline-flex rounded border px-1.5 py-0 text-[11px] font-medium ${
                        ROLE_STYLES[userRole] || ROLE_STYLES.student
                      }`}
                    >
                      {formatRole(userRole)}
                    </span>
                  </div>
                </button>
                <ul
                  tabIndex={0}
                  className="menu dropdown-content z-50 mt-2 w-56 rounded-xl border border-base-300 bg-base-100 p-2 shadow-lg"
                >
                  <li className="px-2 py-1.5 text-xs text-base-content/60 truncate border-b border-base-200 mb-1">
                    {user.email}
                  </li>
                  <li>
                    <Link href={dashboardHref} className="gap-2.5 font-medium">
                      <FiGrid className="h-4 w-4 text-primary" />
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link href="/dashboard/profile" className="gap-2.5 font-medium">
                      <FiUser className="h-4 w-4 text-base-content/70" />
                      Update Profile
                    </Link>
                  </li>
                  <li className="mt-1 border-t border-base-200 pt-1">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="gap-2.5 font-medium text-error hover:bg-error/10"
                    >
                      <FiLogOut className="h-4 w-4" />
                      {signingOut ? "Signing out..." : "Sign Out"}
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link
                href="/sign-in"
                className="btn btn-ghost btn-sm px-4 font-medium"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="btn btn-primary btn-sm px-4 font-semibold"
              >
                Sign Up
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn btn-ghost btn-square btn-sm md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-base-300 bg-base-100 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  setMobileOpen(false);
                  if (link.href === "/#how-it-works") {
                    handleHowItWorksClick(event);
                  }
                }}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive(link.href)
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-base-content/80 hover:bg-base-200"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-base-200 pt-4">
            {isPending ? (
              <div className="flex items-center gap-3">
                <div className="skeleton h-9 w-9 rounded-full" />
                <div className="skeleton h-4 w-32 rounded-md" />
              </div>
            ) : user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 px-1">
                  <Avatar src={user.image} name={user.name} size="md" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-base-content/60">{user.email}</p>
                  </div>
                  <span
                    className={`ml-auto inline-flex rounded border px-2 py-0.5 text-xs font-medium ${
                      ROLE_STYLES[userRole] || ROLE_STYLES.student
                    }`}
                  >
                    {formatRole(userRole)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={dashboardHref}
                    onClick={() => setMobileOpen(false)}
                    className="btn btn-primary btn-sm"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/dashboard/profile"
                    onClick={() => setMobileOpen(false)}
                    className="btn btn-outline btn-sm border-base-300"
                  >
                    Update Profile
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  className="btn btn-ghost btn-sm w-full text-error hover:bg-error/10"
                >
                  <FiLogOut className="h-4 w-4" />
                  {signingOut ? "Signing out..." : "Sign Out"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="btn btn-outline btn-sm border-base-300"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setMobileOpen(false)}
                  className="btn btn-primary btn-sm"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
