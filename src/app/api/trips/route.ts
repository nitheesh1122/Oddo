import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const trips = await prisma.trip.findMany({
            where: { user_id: (session.user as any).id },
            orderBy: { start_date: "asc" },
            include: { stops: true },
        });

        return NextResponse.json(trips);
    } catch (error) {
        console.error("Fetch trips error:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    console.log("Trip API Session:", JSON.stringify(session, null, 2));

    if (!session || !session.user) {
        console.log("Unauthorized: No session or user");
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        console.log("Trip API Body:", body);
        const { title, startDate, endDate, description } = body;

        if (!title || !startDate || !endDate) {
            return NextResponse.json(
                { message: "Missing required fields" },
                { status: 400 }
            );
        }

        console.log("Creating trip for user:", (session.user as any).id);

        const trip = await prisma.trip.create({
            data: {
                user_id: (session.user as any).id,
                title,
                start_date: new Date(startDate),
                end_date: new Date(endDate),
                description,
            },
        });

        return NextResponse.json(trip, { status: 201 });
    } catch (error) {
        console.error("Create trip error:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
