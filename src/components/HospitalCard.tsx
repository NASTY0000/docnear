export type HospitalCardData = {
  name: string;
  type: string;
  city: string;
  area: string;
  distanceLabel: string;
};

export function HospitalCard({ hospital }: { hospital: HospitalCardData }) {
  return (
    <article className="card p-4">
      <h4 className="font-display text-lg text-tide-950 dark:text-sand-50">{hospital.name}</h4>
      <p className="text-sm text-tide-700 dark:text-tide-300">
        {hospital.type} · {hospital.area}, {hospital.city} · {hospital.distanceLabel} away
      </p>
    </article>
  );
}
