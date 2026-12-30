import { NextResponse } from "next/server";
// Uncomment these imports when you are ready to implement Firestore logic:
// import { deleteDoc, doc, getDoc, updateDoc } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import type { RideStatus } from "@/types/ride";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * PATCH /api/rides/[id]
 * Update a ride's status ("Pending" -> "Confirmed" -> "Completed") in Firestore.
 */
export async function PATCH(request: Request, { params }: RouteContext) {
  // TODO: Implement PATCH /api/rides/[id]
  // Step 1: Await params to get the ride ID: const { id } = await params;
  // Step 2: Read the JSON body to get the target status (or compute the next status
  //         in the progression: "Pending" -> "Confirmed" -> "Completed").
  // Step 3: Validate the new status value (return Status 400 if invalid).
  // Step 4: Reference the Firestore document: const rideRef = doc(db, "rides", id);
  //         (Optionally check if the document exists using getDoc(rideRef) and return 404 if not).
  // Step 5: Update the status field: await updateDoc(rideRef, { status: nextStatus });
  // Step 6: Return the updated ride/status as JSON with HTTP Status 200.
  // Step 7: Wrap in try/catch and return Status 500 on unexpected errors.

  void request;
  void params;

  return NextResponse.json(
    { message: "TODO: Implement PATCH /api/rides/[id]" },
    { status: 501 }
  );
}

/**
 * DELETE /api/rides/[id]
 * Delete a ride document from Firestore by ID.
 */
export async function DELETE(request: Request, { params }: RouteContext) {
  // TODO: Implement DELETE /api/rides/[id]
  // Step 1: Await params to get the ride ID: const { id } = await params;
  // Step 2: Reference the Firestore document: const rideRef = doc(db, "rides", id);
  //         (Optionally verify existence with getDoc(rideRef) and return 404 if missing).
  // Step 3: Delete the document: await deleteDoc(rideRef);
  // Step 4: Return a confirmation JSON payload (e.g. { deleted: true, id }) with HTTP Status 200.
  // Step 5: Wrap in try/catch and return Status 500 on unexpected errors.

  void request;
  void params;

  return NextResponse.json(
    { message: "TODO: Implement DELETE /api/rides/[id]" },
    { status: 501 }
  );
}
