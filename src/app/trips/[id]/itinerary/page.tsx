import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import ItineraryBuilder from "@/components/ItineraryBuilder";

async function getTrip(tripId: string) {
    return await prisma.trip.findUnique({
        where: { id: tripId },
        include: {
            stops: {
                include: {
                    activities: {
                        include: {
                            activity: true,
                        },
                        orderBy: { date: "asc" }, // or time
                    },
                },
                orderBy: { order_index: "asc" },
            },
        },
    });
}

export default async function ItineraryPage({ params }: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/login");
    }

    const { id } = await params;
    const trip = await getTrip(id);

    if (!trip) {
        return <div>Trip not found</div>;
    }

    if (trip.user_id !== (session.user as any).id) {
        return <div>Unauthorized</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <ItineraryBuilder trip={trip} />
        </div>
    );
}
