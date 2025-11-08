import IDReviewPanel from "@/components/admin/IDReviewPanel";
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function AdminVerificationsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/login");
  }

  // TODO: Add admin role check
  // For now, allow any logged-in user to access admin panel

  return (
    <div className="px-4 py-6 sm:px-0">
      <h1 className="text-2xl font-bold mb-6">ID Verification Review</h1>
      <IDReviewPanel />
    </div>
  );
}

