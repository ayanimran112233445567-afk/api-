export type VehicleType =
  | "Toyota Corolla"
  | "Skoda Octavia"
  | "Mercedes Vito";

export type RideStatus = "Pending" | "Confirmed" | "Completed";

export interface Ride {
  id: string;
  customerName: string;
  pickup: string;
  dropoff: string;
  vehicle: VehicleType;
  fare: number;
  status: RideStatus;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  createdAt: string | any;
}
