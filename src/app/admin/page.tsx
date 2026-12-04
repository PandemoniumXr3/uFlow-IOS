import { AdminConsole } from "@/components/admin-console";

// The page itself contains no applicant data. Everything is fetched by the
// browser from /api/admin/* with the founder password, and checked server-side.
export const dynamic = "force-static";

export default function AdminPage() {
  return <AdminConsole />;
}
