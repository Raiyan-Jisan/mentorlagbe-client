"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiSave } from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import Avatar from "@/app/components/Avatar";

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    role: "student",
    plan: "free",
    phone: "",
    bio: "",
    image: "",
  });

  useEffect(() => {
    let active = true;
    async function loadProfile() {
      try {
        const res = await apiRequest("/api/users/me");
        if (active && res?.user) {
          setProfile({
            name: res.user.name || "",
            email: res.user.email || "",
            role: res.user.role || "student",
            plan: res.user.plan || "free",
            phone: res.user.phone || "",
            bio: res.user.bio || "",
            image: res.user.image || "",
          });
        }
      } catch (err) {
        if (active) {
          toast.error(err?.message || "Could not load your profile.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProfile();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = profile.name.trim();
    if (cleanName.length < 2) {
      toast.error("Name must be at least 2 characters.");
      return;
    }

    setSaving(true);
    try {
      const res = await apiRequest("/api/users/me", {
        method: "PATCH",
        body: {
          name: cleanName,
          phone: profile.phone.trim(),
          bio: profile.bio.trim(),
          image: profile.image.trim(),
        },
      });
      if (res?.user) {
        setProfile((prev) => ({ ...prev, ...res.user }));
      }
      toast.success("Profile updated.");
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl space-y-4">
        <div className="skeleton h-8 w-48 rounded-lg" />
        <div className="rounded-2xl border border-base-300 bg-base-100 p-6 space-y-4">
          <div className="skeleton h-16 w-16 rounded-full" />
          <div className="skeleton h-10 w-full rounded-lg" />
          <div className="skeleton h-10 w-full rounded-lg" />
          <div className="skeleton h-24 w-full rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
          Update Profile
        </h1>
        <p className="mt-1 text-sm text-base-content/70">
          Manage your display name, contact number, bio, and profile photo.
          Direct ImgBB file upload will be added in Stage 6.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-base-300 bg-base-100 p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center gap-4 border-b border-base-200 pb-5">
          <Avatar src={profile.image} name={profile.name} size="xl" />
          <div className="space-y-1">
            <p className="font-heading text-lg font-bold text-base-content">
              {profile.name || "Member"}
            </p>
            <p className="text-sm text-base-content/65">{profile.email}</p>
            <div className="flex items-center gap-2 pt-1">
              <span className="badge badge-primary badge-sm font-semibold capitalize">
                {profile.role}
              </span>
              <span
                className={`badge badge-sm font-semibold capitalize ${
                  profile.plan === "pro" ? "badge-accent" : "badge-ghost"
                }`}
              >
                {profile.plan} plan
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="profile-name" className="mb-1.5 block text-sm font-medium">
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={profile.name}
              onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
              className="input input-bordered w-full bg-base-100"
              required
            />
          </div>

          <div>
            <label htmlFor="profile-phone" className="mb-1.5 block text-sm font-medium">
              Phone Number
            </label>
            <input
              id="profile-phone"
              type="tel"
              placeholder="+880 1XXX-XXXXXX"
              value={profile.phone}
              onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
              className="input input-bordered w-full bg-base-100"
            />
          </div>
        </div>

        <div>
          <label htmlFor="profile-image" className="mb-1.5 block text-sm font-medium">
            Profile Photo URL
          </label>
          <input
            id="profile-image"
            type="url"
            placeholder="https://example.com/photo.jpg"
            value={profile.image}
            onChange={(e) => setProfile((p) => ({ ...p, image: e.target.value }))}
            className="input input-bordered w-full bg-base-100"
          />
        </div>

        <div>
          <label htmlFor="profile-bio" className="mb-1.5 block text-sm font-medium">
            Bio
          </label>
          <textarea
            id="profile-bio"
            rows={4}
            placeholder="Tell students or tutors a little about your background..."
            value={profile.bio}
            onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
            className="textarea textarea-bordered w-full bg-base-100"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary gap-2 px-6 font-semibold"
          >
            {saving ? (
              <>
                <span className="loading loading-spinner loading-sm" />
                Saving...
              </>
            ) : (
              <>
                <FiSave className="h-4 w-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
