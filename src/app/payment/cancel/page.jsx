import Link from "next/link";
import { FiXCircle } from "react-icons/fi";

export const metadata = { title: "Payment cancelled | MentorLagbe" };

export default function PaymentCancelPage() {
  return (
    <section className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-warning/15 text-warning">
        <FiXCircle className="h-8 w-8" />
      </span>
      <h1 className="mt-6 font-heading text-2xl font-bold text-base-content">
        Payment cancelled
      </h1>
      <p className="mt-2 text-sm text-base-content/70">
        No money was charged. You can upgrade any time from the pricing page.
      </p>
      <Link href="/pricing" className="btn btn-primary mt-6">
        Back to Pricing
      </Link>
    </section>
  );
}