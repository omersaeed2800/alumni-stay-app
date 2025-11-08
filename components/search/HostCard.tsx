"use client";

import Link from "next/link";

interface HostCardProps {
  host: {
    id: string;
    user: {
      id: string;
      name: string | null;
      role: string | null;
      university: {
        name: string;
      } | null;
    };
    city: string | null;
    state: string | null;
    bio: string | null;
    maxGuests: number;
    isAvailable: boolean;
  };
}

export default function HostCard({ host }: HostCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold">{host.user.name || "Anonymous"}</h3>
          <p className="text-gray-600">
            {host.user.role === "alumni" ? "Alumni" : "Student"} • {host.user.university?.name || "University"}
          </p>
        </div>
        {host.isAvailable && (
          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
            Available
          </span>
        )}
      </div>

      <p className="text-gray-700 mb-2">
        {host.city}, {host.state}
      </p>

      {host.bio && (
        <p className="text-gray-600 mb-4 line-clamp-2">{host.bio}</p>
      )}

      <p className="text-sm text-gray-500 mb-4">
        Max guests: {host.maxGuests}
      </p>

      <Link
        href={`/dashboard/requests/new?hostId=${host.user.id}`}
        className="block w-full text-center bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Request Stay
      </Link>
    </div>
  );
}

