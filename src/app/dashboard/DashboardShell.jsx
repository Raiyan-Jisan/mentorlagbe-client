"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  FiBookOpen,
  FiChevronLeft,
  FiChevronRight,
  FiCreditCard,
  FiFileText,
  FiGrid,
  FiHome,
  FiLogOut,
  FiMenu,
  FiPlusCircle,
  FiShield,
  FiUser,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import Logo from "@/app/components/Logo";
import Avatar from "@/app/components/Avatar";
import ThemeToggle from "@/app/components/ThemeToggle";

const ROLE_LINKS = {
  student: [
    { href: "/dashboard/student", label: "Overview", icon: FiGrid },
    {
      href: "/dashboard/student/my-applications",
      label: "My Applications",
      icon: FiFileText,
    },
    { href: "/tuitions", label: "Browse Tuitions", icon: FiBookOpen },
  ],
  tutor: [
    { href: "/dashboard/tutor", label: "Overview", icon: FiGrid },
    {
      href: "/dashboard/tutor/post-tuition",
      label: "Post a Tuition",
      icon: FiPlusCircle,
    },
    {
      href: "/dashboard/tutor/my-tuitions",
      label: "My Tuitions",
      icon: FiBookOpen,
    },
    {
      href: "/dashboard/tutor/applicants",
      label: "Applicants",
      icon: FiUsers,
    },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: FiGrid },
    { href: "/dashboard/admin/users", label: "Manage Users", icon: FiUsers },
    {
      href: "/dashboard/admin/tuitions",
      label: "Tuition Approvals",
      icon: FiShield,
    },
    {
      href: "/dashboard/admin/transactions",
      label: "Transactions",
      icon: FiCreditCard,
    },
  ],
};

const SHARED_LINKS = [
  { href: "/dashboard/profile", label: "Update Profile", icon: FiUser },
  { href: "/", label: "Back to Site", icon: FiHome },
];

const formatRole = (role) =>
  role ? role.charAt(0).toUpperCase() + role.slice(1) : "Student";

export default function DashboardShell({ user, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const navLinks = ROLE_LINKS[user?.role] || ROLE_LINKS.student;

  const isActive = (href) => {
    if (
      href === "/dashboard/student" ||
      href === "/dashboard/tutor" ||
      href === "/dashboard/admin" ||
      href === "/"
    ) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await authClient.signOut();
      toast.success("Signed out");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Could not sign out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  };

  const SidebarContent = ({ compact = false, onNavigate }) => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-base-300 px-4">
        {compact ? (
          <Link
            href="/"
            className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[#312E81] font-heading text-sm font-extrabold text-white"
            aria-label="MentorLagbe home"
          >
            M
          </Link>
        ) : (
          <Logo />
        )}
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="btn btn-ghost btn-square btn-sm lg:hidden"
          aria-label="Close sidebar"
        >
          <FiX className="h-5 w-5" />
        </button>
      </div>

      {/* User profile summary */}
      <div className={`border-b border-base-300 p-4 ${compact ? "flex justify-center" : ""}`}>
        <div className={`flex items-center gap-3 ${compact ? "justify-center" : ""}`}>
          <Avatar src={user.image} name={user.name} size={compact ? "sm" : "md"} />
          {!compact && (
            <div className="min-w-0">
              <p className="truncate font-heading text-sm font-bold text-base-content">
                {user.name}
              </p>
              <p className="truncate text-xs text-base-content/60">{user.email}</p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="badge badge-primary badge-xs font-semibold">
                  {formatRole(user.role)}
                </span>
                <span
                  className={`badge badge-xs font-semibold ${
                    user.plan === "pro" ? "badge-accent" : "badge-ghost"
                  }`}
                >
                  {user.plan === "pro" ? "Pro" : "Free"}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Dashboard navigation">
        {navLinks.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              title={compact ? item.label : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-primary text-primary-content font-semibold"
                  : "text-base-content/75 hover:bg-base-200 hover:text-base-content"
              } ${compact ? "justify-center px-2" : ""}`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!compact && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}

        <div className="my-3 border-t border-base-300" />

        {SHARED_LINKS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              title={compact ? item.label : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-primary/12 text-primary font-semibold"
                  : "text-base-content/75 hover:bg-base-200 hover:text-base-content"
              } ${compact ? "justify-center px-2" : ""}`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!compact && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-base-300 p-3 space-y-2">
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          title={compact ? "Sign Out" : undefined}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-error hover:bg-error/10 transition-colors ${
            compact ? "justify-center px-2" : ""
          }`}
        >
          <FiLogOut className="h-4 w-4 shrink-0" />
          {!compact && <span>{signingOut ? "Signing out..." : "Sign Out"}</span>}
        </button>

        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="hidden w-full items-center justify-center gap-2 rounded-xl border border-base-300 py-2 text-xs font-medium text-base-content/70 hover:bg-base-200 lg:flex"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <FiChevronRight className="h-4 w-4" />
          ) : (
            <>
              <FiChevronLeft className="h-4 w-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-base-200">
      {/* Desktop collapsible sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-base-300 bg-base-100 transition-[width] duration-200 lg:block ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent compact={collapsed} />
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-72 border-r border-base-300 bg-base-100 shadow-xl">
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main dashboard column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-base-300 bg-base-100/95 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="btn btn-ghost btn-square btn-sm lg:hidden"
              aria-label="Open sidebar"
            >
              <FiMenu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-heading text-base font-bold text-base-content">
                {formatRole(user.role)} Dashboard
              </p>
              <p className="hidden truncate text-xs text-base-content/60 sm:block">
                Signed in as {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/dashboard/profile"
              className="flex items-center gap-2 rounded-xl border border-base-300 bg-base-100 py-1 pl-1 pr-3 hover:border-primary/40 transition-colors"
            >
              <Avatar src={user.image} name={user.name} size="sm" />
              <span className="hidden max-w-[120px] truncate text-sm font-medium sm:inline">
                {user.name}
              </span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
