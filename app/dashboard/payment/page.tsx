"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import PaymentForm from "@/components/payments/PaymentForm";

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const requestId = searchParams.get("requestId") || "";
  const [paymentData, setPaymentData] = useState<{
    paymentIntentId: string;
    clientSecret: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const clientSecret = searchParams.get("clientSecret");
    const paymentIntentId = searchParams.get("paymentIntentId");

    if (!requestId) {
      setError("Request ID is required");
      setLoading(false);
      return;
    }

    if (clientSecret && paymentIntentId) {
      // Use client secret from URL (passed from accept action)
      setPaymentData({
        paymentIntentId,
        clientSecret,
      });
      setLoading(false);
    } else {
      // Try to get payment info from transaction
      fetch(`/api/payments?requestId=${requestId}`)
        .then((res) => res.json())
        .then((data) => {
          if (res.ok && data && data.status === "pending") {
            // If payment is pending, we need to retrieve the client secret
            // For security, you should retrieve this from your backend
            setError("Please complete payment through the request acceptance flow");
          } else if (data && data.status === "completed") {
            setError("Payment already completed");
          } else {
            setError("Payment information not found. Please accept the request first.");
          }
          setLoading(false);
        })
        .catch((err) => {
          setError("An error occurred");
          setLoading(false);
        });
    }
  }, [requestId, searchParams]);

  const handlePaymentSuccess = () => {
    router.push("/dashboard/requests");
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return (
      <div className="px-4 py-6 sm:px-0">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (!paymentData) {
    return (
      <div className="px-4 py-6 sm:px-0">
        <div className="text-center text-gray-500">No payment information found</div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <h1 className="text-2xl font-bold mb-6">Complete Payment</h1>
      <p className="mb-6 text-gray-600">
        Please complete your payment to confirm your stay request.
      </p>
      <PaymentForm
        paymentIntentId={paymentData.paymentIntentId}
        clientSecret={paymentData.clientSecret}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}

