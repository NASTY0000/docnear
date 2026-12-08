import { AppShell } from "@/components/AppShell";
import { getSession } from "@/lib/auth";
import { CareDemo } from "@/components/CareDemo";

export default async function CarePage() {
  return (
    <AppShell user={await getSession()}>
      <h1 className="font-display text-4xl">Find and book care</h1>
      <p className="mt-2 max-w-xl">Explore hospitals, diagnostic centres and pharmacy services around Lagos.</p>
      <p className="my-5 rounded-xl bg-tide-100 p-3 text-sm text-tide-950">
        Hackathon demo. All listings, appointments, hospital cards and payments are simulated. Use sample information only.
      </p>
      <CareDemo />
    </AppShell>
  );
}
