"use client";

import { useState } from "react";
import RequestList from "@/components/requests/RequestList";
import Link from "next/link";

export default function RequestsPage() {
  const [type, setType] = useState<"sent" | "received" | "all">("all");

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Stay Requests</h1>
        <Link
          href="/dashboard/search"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Search Hosts
        </Link>
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setType("all")}
          className={`px-4 py-2 rounded-lg ${
            type === "all"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setType("sent")}
          className={`px-4 py-2 rounded-lg ${
            type === "sent"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Sent
        </button>
        <button
          onClick={() => setType("received")}
          className={`px-4 py-2 rounded-lg ${
            type === "received"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Received
        </button>
      </div>

      <RequestList type={type} />
    </div>
  );
}

