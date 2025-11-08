"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface StayRequest {
  id: string;
  status: string;
  message: string;
  numberOfGuests: number;
  requestedDates: string | null;
  createdAt: string;
  guest?: {
    id: string;
    name: string | null;
    university: { name: string } | null;
  };
  host?: {
    id: string;
    name: string | null;
    university: { name: string } | null;
  };
  transaction?: {
    status: string;
  };
}

export default function RequestList({ type }: { type: "sent" | "received" | "all" }) {
  const [requests, setRequests] = useState<StayRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, [type]);

  const fetchRequests = async () => {
    try {
      const response = await fetch(`/api/requests?type=${type}`);
      const data = await response.json();
      if (!response.ok) {
        console.error(data.error);
        return;
      }
      setRequests(data);
    } catch (error) {
      console.error("Error fetching requests:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId: string) => {
    try {
      const response = await fetch(`/api/requests/${requestId}/accept`, {
        method: "POST",
      });
      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Failed to accept request");
        return;
      }

      // Refresh requests
      fetchRequests();

      if (data.redirectUrl) {
        // Redirect to payment page with client secret
        window.location.href = data.redirectUrl;
      } else {
        fetchRequests();
      }
    } catch (error) {
      alert("An error occurred");
    }
  };

  const handleDecline = async (requestId: string) => {
    if (!confirm("Are you sure you want to decline this request?")) {
      return;
    }

    try {
      const response = await fetch(`/api/requests/${requestId}/accept`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        alert(data.error || "Failed to decline request");
        return;
      }

      fetchRequests();
    } catch (error) {
      alert("An error occurred");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (requests.length === 0) {
    return <div className="text-center text-gray-500">No requests found</div>;
  }

  return (
    <div className="space-y-4">
      {requests.map((request) => (
        <div
          key={request.id}
          className="bg-white p-6 rounded-lg shadow"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold">
                {type === "sent"
                  ? `Request to ${request.host?.name || "Host"}`
                  : `Request from ${request.guest?.name || "Guest"}`}
              </h3>
              <p className="text-gray-600 text-sm">
                {type === "sent"
                  ? request.host?.university?.name
                  : request.guest?.university?.name}
              </p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                request.status === "accepted"
                  ? "bg-green-100 text-green-800"
                  : request.status === "declined"
                  ? "bg-red-100 text-red-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {request.status}
            </span>
          </div>

          <p className="text-gray-700 mb-4">{request.message}</p>

          <div className="text-sm text-gray-600 mb-4">
            <p>Guests: {request.numberOfGuests}</p>
            {request.requestedDates && (
              <p>Dates: {request.requestedDates}</p>
            )}
            <p>Created: {new Date(request.createdAt).toLocaleDateString()}</p>
          </div>

          {type === "received" && request.status === "pending" && (
            <div className="flex gap-2">
              <button
                onClick={() => handleAccept(request.id)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Accept
              </button>
              <button
                onClick={() => handleDecline(request.id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Decline
              </button>
            </div>
          )}

          {request.status === "accepted" && (
            <Link
              href={`/dashboard/messages?requestId=${request.id}`}
              className="block mt-4 text-center bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
            >
              View Messages
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}

