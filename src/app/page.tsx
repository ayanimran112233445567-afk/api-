"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { Ride, RideStatus, VehicleType } from "@/types/ride";

function CarIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

function UsersIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function ClockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function CheckCircleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function PlusIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

function MapPinIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function NavigationIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );
}

function TrashIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  );
}

const VEHICLES: VehicleType[] = [
  "Toyota Corolla",
  "Skoda Octavia",
  "Mercedes Vito",
];

// Uncomment the sample ride inside INITIAL_RIDES below to preview the table UI immediately
const INITIAL_RIDES: Ride[] = [
  // {
  //   id: "sample-ride-001",
  //   customerName: "Sarah Jenkins",
  //   pickup: "Heathrow Terminal 5",
  //   dropoff: "Canary Wharf, London",
  //   vehicle: "Mercedes Vito",
  //   fare: 85,
  //   status: "Pending",
  //   createdAt: new Date().toISOString(),
  // },
];

function getStatusBadgeClasses(status: RideStatus): string {
  switch (status) {
    case "Pending":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "Confirmed":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "Completed":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
  }
}

function getNextStatus(status: RideStatus): RideStatus | null {
  if (status === "Pending") return "Confirmed";
  if (status === "Confirmed") return "Completed";
  return null;
}

export default function DispatchDashboardPage() {
  const [rides, setRides] = useState<Ride[]>(INITIAL_RIDES);

  // Add New Ride Form state
  const [customerName, setCustomerName] = useState("");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [vehicle, setVehicle] = useState<VehicleType>("Toyota Corolla");
  const [fare, setFare] = useState("");

  useEffect(() => {
    // TODO: Call GET /api/rides here
    // Example steps:
    // 1. Fetch "/api/rides"
    // 2. Parse JSON response into Ride[]
    // 3. Call setRides(data) to populate the dashboard
    void setRides;
  }, []);

  // Derived summary metrics from the rides state array
  const totalRides = rides.length;
  const pendingRides = rides.filter((ride) => ride.status === "Pending").length;
  const completedRides = rides.filter(
    (ride) => ride.status === "Completed"
  ).length;

  function handleAddRide(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newRidePayload = {
      customerName: customerName.trim(),
      pickup: pickup.trim(),
      dropoff: dropoff.trim(),
      vehicle,
      fare: Number(fare) || 0,
    };

    // TODO: Call POST /api/rides here
    // Example steps:
    // 1. Send POST request to "/api/rides" with JSON.stringify(newRidePayload)
    // 2. If response is OK (201), append the returned Ride to state: setRides((prev) => [createdRide, ...prev])
    // 3. Reset the form fields (setCustomerName(""), setPickup(""), setDropoff(""), setFare(""))
    void newRidePayload;
  }

  function handleAdvanceStatus(ride: Ride) {
    const nextStatus = getNextStatus(ride.status);
    if (!nextStatus) return;

    // TODO: Call PATCH /api/rides/[id] here
    // Example steps:
    // 1. Send PATCH request to `/api/rides/${ride.id}` with JSON.stringify({ status: nextStatus })
    // 2. If response is OK (200), update the matching ride's status in state:
    //    setRides((prev) => prev.map((r) => (r.id === ride.id ? { ...r, status: nextStatus } : r)))
    void nextStatus;
  }

  function handleDeleteRide(rideId: string) {
    // TODO: Call DELETE /api/rides/[id] here
    // Example steps:
    // 1. Send DELETE request to `/api/rides/${rideId}`
    // 2. If response is OK (200), remove the ride from state:
    //    setRides((prev) => prev.filter((r) => r.id !== rideId))
    void rideId;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navigation / Brand Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
              <CarIcon className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-slate-900">
                Citywide Travels
              </h1>
              <p className="text-xs text-slate-500">
                Mini Dispatch &amp; Ride Manager
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Dispatch Desk
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Section 1: Top Summary Bar */}
        <section aria-label="Dispatch summary" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Total Rides</p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <UsersIcon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
              {totalRides}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              All scheduled &amp; past bookings
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Pending Rides
              </p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <ClockIcon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
              {pendingRides}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Awaiting dispatch confirmation
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Completed Rides
              </p>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <CheckCircleIcon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
              {completedRides}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Successfully finished trips
            </p>
          </div>
        </section>

        {/* Section 2: Add New Ride Form */}
        <section
          aria-labelledby="add-ride-heading"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-5">
            <h2
              id="add-ride-heading"
              className="text-base font-semibold text-slate-900"
            >
              Add New Ride
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Enter passenger and trip details to queue a new dispatch booking.
            </p>
          </div>

          <form
            onSubmit={handleAddRide}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6"
          >
            <div className="lg:col-span-2">
              <label
                htmlFor="customerName"
                className="mb-1.5 block text-xs font-medium text-slate-700"
              >
                Customer Name
              </label>
              <input
                id="customerName"
                type="text"
                required
                placeholder="e.g. Sarah Jenkins"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="pickup"
                className="mb-1.5 block text-xs font-medium text-slate-700"
              >
                Pickup Location
              </label>
              <input
                id="pickup"
                type="text"
                required
                placeholder="e.g. Heathrow Terminal 5"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="dropoff"
                className="mb-1.5 block text-xs font-medium text-slate-700"
              >
                Dropoff Location
              </label>
              <input
                id="dropoff"
                type="text"
                required
                placeholder="e.g. Canary Wharf, London"
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="vehicle"
                className="mb-1.5 block text-xs font-medium text-slate-700"
              >
                Vehicle
              </label>
              <select
                id="vehicle"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value as VehicleType)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              >
                {VEHICLES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="fare"
                className="mb-1.5 block text-xs font-medium text-slate-700"
              >
                Fare (£)
              </label>
              <input
                id="fare"
                type="number"
                min="0"
                step="0.01"
                required
                placeholder="e.g. 65.00"
                value={fare}
                onChange={(e) => setFare(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <div className="flex items-end lg:col-span-2">
              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
              >
                <PlusIcon className="h-4 w-4" />
                Add Ride
              </button>
            </div>
          </form>
        </section>

        {/* Section 3: Rides Table / List */}
        <section
          aria-labelledby="rides-list-heading"
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <div>
              <h2
                id="rides-list-heading"
                className="text-base font-semibold text-slate-900"
              >
                Active &amp; Recent Rides
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Track ride progress and update dispatch status in real time.
              </p>
            </div>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              {totalRides} {totalRides === 1 ? "ride" : "rides"}
            </span>
          </div>

          {rides.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <CarIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900">
                No rides scheduled yet
              </h3>
              <p className="mt-1 max-w-sm text-sm text-slate-500">
                Connect{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">
                  GET /api/rides
                </code>{" "}
                or uncomment the sample ride in{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">
                  src/app/page.tsx
                </code>{" "}
                to preview the list layout.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/75 text-xs font-medium uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-3">Customer</th>
                    <th className="px-6 py-3">Route</th>
                    <th className="px-6 py-3">Vehicle</th>
                    <th className="px-6 py-3">Fare</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {rides.map((ride) => {
                    const nextStatus = getNextStatus(ride.status);

                    return (
                      <tr
                        key={ride.id}
                        className="transition-colors hover:bg-slate-50/75"
                      >
                        <td className="whitespace-nowrap px-6 py-4">
                          <div className="font-medium text-slate-900">
                            {ride.customerName}
                          </div>
                          <div className="text-xs text-slate-400">
                            ID: {ride.id}
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1 text-xs">
                            <span className="inline-flex items-center gap-1.5 text-slate-700">
                              <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                              {ride.pickup}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-slate-500">
                              <NavigationIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                              {ride.dropoff}
                            </span>
                          </div>
                        </td>

                        <td className="whitespace-nowrap px-6 py-4 text-slate-700">
                          {ride.vehicle}
                        </td>

                        <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900">
                          £{ride.fare.toFixed(2)}
                        </td>

                        <td className="whitespace-nowrap px-6 py-4">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClasses(
                              ride.status
                            )}`}
                          >
                            {ride.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-6 py-4 text-right">
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              disabled={!nextStatus}
                              onClick={() => handleAdvanceStatus(ride)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {nextStatus === "Confirmed"
                                ? "Confirm"
                                : nextStatus === "Completed"
                                  ? "Complete"
                                  : "Completed"}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteRide(ride.id)}
                              aria-label={`Delete ride for ${ride.customerName}`}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50/50 px-3 py-1.5 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100/70"
                            >
                              <TrashIcon className="h-3.5 w-3.5" />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
