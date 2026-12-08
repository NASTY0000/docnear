import { getSession } from "@/lib/auth";
import { listEmergency } from "@/lib/emergency";
import { EMERGENCY_NUMBER_NG } from "@/lib/constants";
import { LAGOS_PRESETS } from "@/lib/geo";
import { AppShell } from "@/components/AppShell";
import { HospitalCard } from "@/components/HospitalCard";

export default async function EmergencyPage({
  searchParams,
}: {
  searchParams: Promise<{ preset?: string }>;
}) {
  const [user, q] = await Promise.all([getSession(), searchParams]);
  const area = LAGOS_PRESETS.find((preset) => preset.id === q.preset) ?? LAGOS_PRESETS[0];
  const demo = await listEmergency(area.lat, area.lng);

  return (
    <AppShell user={user}>
      <div className="rounded-2xl bg-coral-600 px-4 py-5 text-white shadow-lift">
        <h1 className="font-display text-3xl">Emergency help</h1>
        <p className="mt-1 text-sm text-white/90">
          For an emergency in Nigeria, call{" "}
          <a className="font-semibold underline" href={`tel:${EMERGENCY_NUMBER_NG}`}>
            {EMERGENCY_NUMBER_NG}
          </a>.
        </p>
      </div>

      <h2 className="mt-8 font-display text-2xl">Lagos emergency directory demo</h2>
      <p className="mt-1 text-sm text-ink-700 dark:text-tide-300">
        These sample hospitals and doctor listings are for demonstration only. For urgent care, call {EMERGENCY_NUMBER_NG}.
      </p>
      <nav aria-label="Demo search area" className="mt-4 flex flex-wrap gap-2">
        {LAGOS_PRESETS.map((preset) => (
          <a
            key={preset.id}
            href={`/emergency?preset=${preset.id}`}
            aria-current={preset.id === area.id ? "true" : undefined}
            className={preset.id === area.id ? "btn-primary text-xs" : "btn-secondary text-xs"}
          >
            {preset.label}
          </a>
        ))}
      </nav>
      <h3 className="mt-6 font-display text-xl">Sample hospitals near {area.area}</h3>
      <div className="mt-3 grid gap-3">
        {demo.hospitals.map((hospital) => (
          <HospitalCard key={hospital.id} hospital={hospital} />
        ))}
      </div>
      <h3 className="mt-6 font-display text-xl">Example doctor availability</h3>
      <ul className="mt-3 grid gap-3">
        {demo.doctors.map((doctor) => (
          <li key={doctor.id} className="card p-4">
            <p className="font-semibold">{doctor.specialty}</p>
            <p className="text-sm">{doctor.locationLabel} · {doctor.distanceLabel} away</p>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
