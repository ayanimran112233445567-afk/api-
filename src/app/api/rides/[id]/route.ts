import { NextResponse } from "next/server";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { RideStatus } from "@/types/ride";

interface RouteContext {
  params: Promise<{ id: string }>;
}

const VALID_STATUSES: RideStatus[] = ["Pending", "Confirmed", "Completed"];

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = await request.json();
    const status = body.status as RideStatus;

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const rideRef = doc(db, "rides", id);
    await updateDoc(rideRef, { status });

    return NextResponse.json({ id, status }, { status: 200 });
  } catch (error) {
    console.error("PATCH /api/rides/[id] error:", error);
    return NextResponse.json({ error: "Failed to update ride" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    await deleteDoc(doc(db, "rides", id));

    return NextResponse.json({ deleted: true, id }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/rides/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete ride" }, { status: 500 });
  }
}