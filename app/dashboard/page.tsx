import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth/login");
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    include: {
      university: true,
      profile: true,
      idVerification: true,
    },
  });

  if (!user) {
    redirect("/auth/login");
  }

  // Check verification status
  const needsEmailVerification = !user.emailVerified;
  const needsIDVerification = !user.idVerified;
  const needsProfile = !user.profile;

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="border-4 border-dashed border-gray-200 rounded-lg p-8">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        {needsEmailVerification && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <p className="text-yellow-800">
              Please verify your email address. Check your inbox for a verification link.
            </p>
          </div>
        )}

        {user.emailVerified && needsIDVerification && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <p className="text-yellow-800 mb-2">
              Please upload your university ID for verification.
            </p>
            <Link
              href="/dashboard/profile"
              className="text-blue-600 hover:text-blue-800 underline"
            >
              Go to Profile
            </Link>
          </div>
        )}

        {user.idVerification?.status === "pending" && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <p className="text-blue-800">
              Your ID is under review. Please wait for admin approval.
            </p>
          </div>
        )}

        {user.idVerification?.status === "rejected" && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p className="text-red-800">
              Your ID verification was rejected: {user.idVerification.rejectionReason}
            </p>
            <Link
              href="/dashboard/profile"
              className="text-blue-600 hover:text-blue-800 underline"
            >
              Update Your Profile
            </Link>
          </div>
        )}

        {user.emailVerified && user.idVerified && needsProfile && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <p className="text-yellow-800 mb-2">
              Please complete your profile to start using the platform.
            </p>
            <Link
              href="/dashboard/profile"
              className="text-blue-600 hover:text-blue-800 underline"
            >
              Create Profile
            </Link>
          </div>
        )}

        {user.emailVerified && user.idVerified && user.profile && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link
                href="/dashboard/search"
                className="block p-6 bg-white border rounded-lg shadow hover:shadow-lg transition-shadow"
              >
                <h2 className="text-xl font-semibold mb-2">Search Hosts</h2>
                <p className="text-gray-600">
                  Find hosts in your destination city
                </p>
              </Link>

              <Link
                href="/dashboard/requests"
                className="block p-6 bg-white border rounded-lg shadow hover:shadow-lg transition-shadow"
              >
                <h2 className="text-xl font-semibold mb-2">My Requests</h2>
                <p className="text-gray-600">
                  View your stay requests
                </p>
              </Link>
            </div>

            <div className="bg-white border rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Profile Summary</h2>
              <div className="space-y-2">
                <p>
                  <span className="font-medium">Name:</span> {user.name || "Not set"}
                </p>
                <p>
                  <span className="font-medium">University:</span>{" "}
                  {user.university?.name || "Not set"}
                </p>
                <p>
                  <span className="font-medium">Location:</span>{" "}
                  {user.profile?.city && user.profile?.state
                    ? `${user.profile.city}, ${user.profile.state}`
                    : "Not set"}
                </p>
                <p>
                  <span className="font-medium">Available:</span>{" "}
                  {user.profile?.isAvailable ? "Yes" : "No"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

