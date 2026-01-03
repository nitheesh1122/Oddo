import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    try {
        const trip = await prisma.trip.findUnique({
            where: { id },
            include: {
                stops: {
                    include: {
                        activities: {
                            include: { activity: true },
                        },
                    },
                    orderBy: { order_index: "asc" },
                },
            },
        });

        if (!trip) {
            return NextResponse.json({ message: "Trip not found" }, { status: 404 });
        }

        if (trip.user_id !== (session.user as any).id) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
        }

        return NextResponse.json(trip);
    } catch (error) {
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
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

        await prisma.trip.delete({ where: { id } });

        return NextResponse.json({ message: "Trip deleted" });
    } catch (error) {
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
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

        const body = await req.json();
        const { title, description, startDate, endDate } = body;

        const updatedTrip = await prisma.trip.update({
            where: { id },
            data: {
                title,
                description,
                start_date: startDate ? new Date(startDate) : undefined,
                end_date: endDate ? new Date(endDate) : undefined,
            },
        });

        return NextResponse.json(updatedTrip);
    } catch (error) {
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
