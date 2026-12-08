import { prisma } from "./db";
import { LAUNCH_CITY } from "./geo";
import { EMERGENCY_NUMBER_NG } from "./constants";
import { formatDistance, sortByDistance } from "./distance";
import { DomainError } from "./errors";

export async function listEmergency(lat: number, lng: number) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    throw new DomainError("Valid coordinates are required for the demo directory");
  }

  const [hospitals, doctors] = await Promise.all([
    prisma.hospital.findMany({ where: { emergencyCapable: true, city: LAUNCH_CITY } }),
    prisma.doctorProfile.findMany({ where: { status: "ONLINE", city: LAUNCH_CITY } }),
  ]);
  const origin = { lat, lng };

  return {
    demo: true,
    requiresPayment: false,
    emergencyNumber: EMERGENCY_NUMBER_NG,
    hospitals: sortByDistance(hospitals, origin, (hospital) => hospital).map((hospital) => ({
      id: hospital.id,
      name: hospital.name,
      type: hospital.type,
      city: hospital.city,
      area: hospital.area,
      distanceLabel: formatDistance(hospital.distanceKm),
    })),
    doctors: sortByDistance(doctors, origin, (doctor) => doctor).map((doctor) => ({
      id: doctor.id,
      specialty: doctor.specialty,
      locationLabel: doctor.locationLabel,
      distanceLabel: formatDistance(doctor.distanceKm),
    })),
  };
}
