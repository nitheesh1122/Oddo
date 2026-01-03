import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { nanoid } from "nanoid";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    try {
        const trip = await prisma.trip.findUnique({ where: { id } });

        if (!trip) {
            return NextResponse.json({ message: "Trip not found" }, { status: 404 });
        }

        if (trip.user_id !== (session.user as any).id) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
        }

        // Check if already shared
        const existingShare = await prisma.sharedTrip.findFirst({
            where: { trip_id: id },
        });

        if (existingShare) {
            return NextResponse.json(existingShare);
        }

        // Create new share
        const slug = nanoid(10);
        const sharedTrip = await prisma.sharedTrip.create({
            data: {
                trip_id: id,
                public_slug: slug,
            },
        });

        return NextResponse.json(sharedTrip);
    } catch (error) {
        console.error("Share trip error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
