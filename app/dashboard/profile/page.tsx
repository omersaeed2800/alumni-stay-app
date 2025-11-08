import ProfileForm from "@/components/profile/ProfileForm";
import IDUpload from "@/components/profile/IDUpload";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth/login");
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    include: {
      profile: true,
      idVerification: true,
    },
  });

  if (!user) {
    redirect("/auth/login");
  }

  const needsIDUpload =
    user.emailVerified && !user.idVerification && !user.idVerified;
  const hasProfile = !!user.profile;

  return (
    <div className="px-4 py-6 sm:px-0">
      <h1 className="text-2xl font-bold mb-6">Profile</h1>

      {needsIDUpload && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">ID Verification</h2>
          <IDUpload />
        </div>
      )}

      {user.idVerification?.status === "pending" && (
        <div className="mb-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800">
            Your ID is under review. Please wait for admin approval.
          </p>
        </div>
      )}

      {(hasProfile || user.idVerified) && (
        <div>
          <h2 className="text-xl font-semibold mb-4">
            {hasProfile ? "Edit Profile" : "Create Profile"}
          </h2>
          <ProfileForm />
        </div>
      )}
    </div>
  );
}

