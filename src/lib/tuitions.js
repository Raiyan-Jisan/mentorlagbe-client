const SERVER_URL = (process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000")
  .trim()
  .replace(/\/+$/, "");

export const TUITION_MODES = ["Online", "Offline"];

export const TUITION_SUBJECTS = [
  "Mathematics",
  "Higher Math",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "ICT",
  "IELTS",
  "Programming",
  "Accounting",
  "Economics",
  "General Science",
];

export const CLASS_LEVELS = [
  "Class 6–8",
  "SSC",
  "HSC",
  "O-Level",
  "A-Level",
  "University",
  "Admission",
  "Professional",
];

export function formatBDT(amount) {
  const numeric = Number(amount) || 0;
  return `৳${numeric.toLocaleString("en-BD")}`;
}

export async function fetchPublicTuitions(params = {}) {
  const url = new URL(`${SERVER_URL}/api/tuitions`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "" && value !== "All") {
      url.searchParams.set(key, String(value).trim());
    }
  });

  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch tuitions (${res.status})`);
  }
  return res.json();
}

export async function fetchTuitionFilters() {
  const res = await fetch(`${SERVER_URL}/api/tuitions/filters`, { cache: "no-store" });
  if (!res.ok) {
    return {
      subjects: TUITION_SUBJECTS,
      classLevels: CLASS_LEVELS,
      modes: TUITION_MODES,
    };
  }
  return res.json();
}

export async function fetchTuitionDetails(id) {
  const res = await fetch(`${SERVER_URL}/api/tuitions/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
  if (res.status === 400 || res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Failed to load tuition details (${res.status})`);
  }
  return res.json();
}

export async function fetchPlatformStats() {
  try {
    const res = await fetch(`${SERVER_URL}/api/stats`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
