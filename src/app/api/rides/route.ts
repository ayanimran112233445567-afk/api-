import { NextResponse } from "next/server";
import { addDoc, collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Ride } from "@/types/ride";

export async function GET() {
  try {
    const q = query(collection(db, "rides"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    const rides: Ride[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Ride, "id">),
    }));

    return NextResponse.json(rides, { status: 200 });
  } catch (error) {
    console.error("GET /api/rides error:", error);
    return NextResponse.json({ error: "Failed to fetch rides" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const customerName = String(body.customerName ?? "").trim();
    const pickup = String(body.pickup ?? "").trim();
    const dropoff = String(body.dropoff ?? "").trim();

    if (!customerName || !pickup || !dropoff) {
      return NextResponse.json(
        { error: "customerName, pickup, and dropoff are required" },
        { status: 400 }
      );
    }

    const newRide: Omit<Ride, "id"> = {
      customerName,
      pickup,
      dropoff,
      vehicle: body.vehicle || "Toyota Corolla",
      fare: Number(body.fare) || 0,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    const docRef = await addDoc(collection(db, "rides"), newRide);

    return NextResponse.json({ id: docRef.id, ...newRide }, { status: 201 });
  } catch (error) {
    console.error("POST /api/rides error:", error);
    return NextResponse.json({ error: "Failed to create ride" }, { status: 500 });
  }
}