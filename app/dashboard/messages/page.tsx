"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import MessageThread from "@/components/messaging/MessageThread";

export default function MessagesPage() {
  const searchParams = useSearchParams();
  const requestId = searchParams.get("requestId");
  const [currentUserId, setCurrentUserId] = useState("");

  useEffect(() => {
    // Get current user ID
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.id) {
          setCurrentUserId(data.id);
        }
      });
  }, []);

  if (!requestId) {
    return (
      <div className="px-4 py-6 sm:px-0">
        <div className="text-center text-gray-500">
          Please select a request to view messages
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="bg-white rounded-lg shadow h-[600px] flex flex-col">
        <div className="border-b p-4">
          <h1 className="text-xl font-semibold">Messages</h1>
        </div>
        {currentUserId && (
          <MessageThread requestId={requestId} currentUserId={currentUserId} />
        )}
      </div>
    </div>
  );
}

