"use client";

import { useEffect, useState } from "react";
import { appointmentSteps, areas, categories, deliverySteps, homeSteps, pickupSteps, providers, slots, type Category } from "@/lib/care-demo";
import { formatNGN } from "@/lib/money";

type Booking = {
  reference: string;
  providerId: string;
  service: string;
  slot: string;
  step: number;
  cancelled: boolean;
};
const storageKey = "docnear-care-demo-v1";

function stepsFor(booking: Booking) {
  if (booking.service.includes("delivery")) return deliverySteps;
  if (booking.service.includes("pickup")) return pickupSteps;
  if (booking.service.includes("home collection")) return homeSteps;
  return appointmentSteps;
}

export function CareDemo() {
  const [category, setCategory] = useState<Category>("Hospitals");
  const [area, setArea] = useState("All areas");
  const [query, setQuery] = useState("");
  const [openOnly, setOpenOnly] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const records: unknown = JSON.parse(saved);
        if (Array.isArray(records)) setBookings(records);
      }
    } catch {
      setNotice("Saved demo bookings could not be loaded.");
    }
  }, []);

  function save(next: Booking[], message: string) {
    setBookings(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setNotice(message);
    } catch {
      setNotice(message + " Your browser could not save the change for later.");
    }
  }

  const matches = providers.filter((provider) =>
    provider.category === category &&
    (area === "All areas" || provider.area === area) &&
    (!openOnly || provider.open) &&
    [provider.name, provider.detail, ...provider.services.map((service) => service.name)]
      .some((value) => value.toLowerCase().includes(query.trim().toLowerCase())),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((item) => (
          <button key={item} type="button" aria-pressed={item === category}
            className={item === category ? "btn-primary" : "btn-secondary"}
            onClick={() => { setCategory(item); setQuery(""); }}>
            {item}
          </button>
        ))}
        <a className="btn-ghost" href="#care-bookings">My demo bookings</a>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1">
          <span className="label">Service or facility</span>
          <input className="input" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="label">Lagos area</span>
          <select className="input" value={area} onChange={(event) => setArea(event.target.value)}>
            <option>All areas</option>
            {areas.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 self-end py-3 text-sm">
          <input type="checkbox" checked={openOnly} onChange={(event) => setOpenOnly(event.target.checked)} />
          Sample listings marked open
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {matches.length === 0 && <p>No sample providers match these filters.</p>}
        {matches.map((provider) => (
          <article key={provider.id} className="card space-y-3 p-5">
            <div>
              <h2 className="font-display text-2xl">{provider.name}</h2>
              <p className="text-sm">{provider.area} · {provider.open ? "Open in demo" : "Closed in demo"} · {provider.hours}</p>
            </div>
            <p className="text-sm">{provider.detail}</p>
            {provider.services.map((service) => (
              <form key={service.name} className="border-t border-tide-200 pt-3" onSubmit={(event) => {
                event.preventDefault();
                const slot = String(new FormData(event.currentTarget).get("slot"));
                if (bookings.some((booking) => !booking.cancelled && booking.step < stepsFor(booking).length - 1 &&
                  booking.providerId === provider.id && booking.service === service.name && booking.slot === slot)) {
                  setNotice("You already have an active request for that service and slot.");
                  return;
                }
                save([{
                  reference: `DN-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
                  providerId: provider.id, service: service.name, slot, step: 0, cancelled: false,
                }, ...bookings], "Demo request added to My demo bookings.");
              }}>
                <p className="mb-2 text-sm font-semibold">{service.name} · {formatNGN(service.fee * 100)}</p>
                <div className="flex flex-wrap gap-2">
                  <select className="input max-w-40" name="slot" aria-label={`Demo slot for ${service.name}`}>
                    {slots.map((slot) => <option key={slot}>{slot}</option>)}
                  </select>
                  <button type="submit" className="btn-primary">
                    {category === "Pharmacy" ? "Send sample prescription" : "Request demo booking"}
                  </button>
                </div>
              </form>
            ))}
          </article>
        ))}
      </div>
      <section id="care-bookings" className="scroll-mt-24 space-y-3">
        <h2 className="font-display text-3xl">My demo bookings</h2>
        <p className="text-sm">Sample history is saved in this browser.</p>
        <p className="text-sm font-medium" role="status">{notice}</p>
        {bookings.length === 0 && <p className="text-sm">Request a service to try the confirmation and payment flow.</p>}
        {bookings.map((booking) => {
          const provider = providers.find((item) => item.id === booking.providerId);
          const service = provider?.services.find((item) => item.name === booking.service);
          if (!provider || !service) return null;
          const steps = stepsFor(booking);
          const active = !booking.cancelled && booking.step < steps.length - 1;
          return (
            <article className="card space-y-3 p-4" key={booking.reference}>
              <h3 className="font-display text-xl">{booking.service}</h3>
              <p className="text-sm">{provider.name} · {booking.slot} · {booking.reference} · {formatNGN(service.fee * 100)}</p>
              <p className="text-sm font-semibold">{booking.cancelled ? "Cancelled" : steps[booking.step]}</p>
              {provider.category === "Hospitals" && booking.step >= 1 && !booking.cancelled && (
                <p className="rounded-lg bg-tide-100 p-3 text-sm text-tide-950">
                  Sample digital hospital card · {provider.name} · Patient no. DEMO-{provider.id.toUpperCase()}
                </p>
              )}
              {active && provider.category !== "Pharmacy" && booking.step < 2 && (
                <label className="block max-w-52 text-sm">
                  Reschedule demo booking
                  <select className="input" value={booking.slot} onChange={(event) => {
                    const slot = event.target.value;
                    if (bookings.some((item) => !item.cancelled && item.reference !== booking.reference &&
                      item.step < stepsFor(item).length - 1 && item.providerId === booking.providerId &&
                      item.service === booking.service && item.slot === slot)) {
                      setNotice("You already have an active request for that slot.");
                      return;
                    }
                    save(bookings.map((item) => item.reference === booking.reference
                      ? { ...item, slot, step: 0 } : item), "Updated slot sent for demo confirmation.");
                  }}>
                    {slots.map((slot) => <option key={slot}>{slot}</option>)}
                  </select>
                </label>
              )}
              {active && (
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" className="btn-primary" onClick={() =>
                    save(bookings.map((item) => item.reference === booking.reference ? { ...item, step: item.step + 1 } : item), steps[booking.step + 1])
                  }>
                    {booking.step === 1 ? "Pay in demo" : `Simulate: ${steps[booking.step + 1]}`}
                  </button>
                  {booking.step < 2 && (
                    <button type="button" className="btn-secondary" onClick={() =>
                      save(bookings.map((item) => item.reference === booking.reference ? { ...item, cancelled: true } : item), "Demo booking cancelled.")
                    }>Cancel request</button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
}
