import { Suspense } from "react";
import SuccessClient from "./SuccessClient";

export const metadata = { title: "Payment | MentorLagbe" };

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="skeleton mx-auto my-20 h-64 max-w-lg rounded-2xl" />}>
      <SuccessClient />
    </Suspense>
  );
}