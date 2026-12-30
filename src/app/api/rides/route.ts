import { NextResponse } from "next/server";
// Uncomment these imports when you are ready to implement Firestore logic:
// import { addDoc, collection, getDocs, orderBy, query } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import type { Ride } from "@/types/ride";

/**
 * GET /api/rides
 * Fetch all rides from the Firestore "rides" collection.
 */
export async function GET() {
  // TODO: Implement GET /api/rides
  // Step 1: Reference the Firestore "rides" collection using collection(db, "rides")
  //         (optionally order by "createdAt" descending with query & orderBy).
  // Step 2: Fetch documents using getDocs(...).
  // Step 3: Map each document into a Ride object: { id: doc.id, ...doc.data() }.
  // Step 4: Return the array as JSON with HTTP Status 200:
  //         return NextResponse.json(rides, { status: 200 });
  // Step 5: Wrap in try/catch and return Status 500 on unexpected errors.

  return NextResponse.json(
    { message: "TODO: Implement GET /api/rides" },
    { status: 501 }
  );
}

/**
 * POST /api/rides
 * Validate input and create a new ride document in Firestore.
 */
export async function POST(request: Request) {
  // TODO: Implement POST /api/rides
  // Step 1: Parse the JSON body: const body = await request.json();
  // Step 2: Validate that customerName, pickup, and dropoff are non-empty strings.
  //         If any required field is missing/empty, return Status 400:
  //         return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  // Step 3: Build the new ride object with:
  //         - customerName, pickup, dropoff, vehicle, fare (Number(body.fare))
  //         - status: "Pending"
  //         - createdAt: new Date().toISOString() (or Firestore serverTimestamp())
  // Step 4: Save to Firestore "rides" collection using addDoc(collection(db, "rides"), newRide).
  // Step 5: Return the created ride (including id: docRef.id) with HTTP Status 201:
  //         return NextResponse.json({ id: docRef.id, ...newRide }, { status: 201 });
  // Step 6: Wrap in try/catch and return Status 500 on unexpected errors.

  void request;

  return NextResponse.json(
    { message: "TODO: Implement POST /api/rides" },
    { status: 501 }
  );
}
