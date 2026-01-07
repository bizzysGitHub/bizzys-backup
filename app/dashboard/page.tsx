import { requireUser } from "@/lib/auth/requiredUser";

export default async function Dashboard() {
  const user = await requireUser();

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Dashboard</h1>
      <p>User ID: {user.id}</p>
      <p>Email: {user.email}</p>
    </main>
  );
}