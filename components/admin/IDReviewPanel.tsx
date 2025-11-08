"use client";

import { useState, useEffect } from "react";

interface IDVerification {
  id: string;
  idImageUrl: string;
  status: string;
  rejectionReason: string | null;
  user: {
    id: string;
    name: string | null;
    email: string;
    gender: string | null;
    university: { name: string } | null;
  };
  createdAt: string;
}

export default function IDReviewPanel() {
  const [verifications, setVerifications] = useState<IDVerification[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    fetchVerifications();
  }, [status]);

  const fetchVerifications = async () => {
    try {
      const response = await fetch(`/api/admin/verifications?status=${status}`);
      const data = await response.json();
      if (!response.ok) {
        console.error(data.error);
        return;
      }
      setVerifications(data);
    } catch (error) {
      console.error("Error fetching verifications:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async (
    verificationId: string,
    action: "approved" | "rejected",
    rejectionReason?: string
  ) => {
    try {
      const response = await fetch("/api/admin/verifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          verificationId,
          status: action,
          rejectionReason,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Failed to update verification");
        return;
      }

      fetchVerifications();
    } catch (error) {
      alert("An error occurred");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <button
          onClick={() => setStatus("pending")}
          className={`px-4 py-2 rounded-lg ${
            status === "pending"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Pending
        </button>
        <button
          onClick={() => setStatus("approved")}
          className={`px-4 py-2 rounded-lg ${
            status === "approved"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Approved
        </button>
        <button
          onClick={() => setStatus("rejected")}
          className={`px-4 py-2 rounded-lg ${
            status === "rejected"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Rejected
        </button>
      </div>

      {verifications.length === 0 ? (
        <div className="text-center text-gray-500">No verifications found</div>
      ) : (
        <div className="space-y-4">
          {verifications.map((verification) => (
            <div
              key={verification.id}
              className="bg-white p-6 rounded-lg shadow"
            >
              <div className="mb-4">
                <h3 className="text-lg font-semibold">
                  {verification.user.name || "Anonymous"}
                </h3>
                <p className="text-gray-600">{verification.user.email}</p>
                <p className="text-sm text-gray-500">
                  {verification.user.university?.name} • {verification.user.gender}
                </p>
              </div>

              <div className="mb-4">
                <img
                  src={verification.idImageUrl}
                  alt="ID Verification"
                  className="max-w-md border rounded-lg"
                />
              </div>

              {verification.status === "pending" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleReview(verification.id, "approved")}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => {
                      const reason = prompt("Rejection reason:");
                      if (reason) {
                        handleReview(verification.id, "rejected", reason);
                      }
                    }}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              )}

              {verification.rejectionReason && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
                  <p className="text-sm text-red-800">
                    <strong>Rejection Reason:</strong> {verification.rejectionReason}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

