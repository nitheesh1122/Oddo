import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";

async function getPublicTrip(slug: string) {
    const sharedTrip = await prisma.sharedTrip.findUnique({
        where: { public_slug: slug },
        include: {
            trip: {
                include: {
                    user: true,
                    stops: {
                        include: {
                            activities: {
                                include: {
                                    activity: true,
                                },
                                orderBy: { date: "asc" },
                            },
                        },
                        orderBy: { order_index: "asc" },
                    },
                },
            },
        },
    });

    return sharedTrip?.trip;
}

export default async function PublicTripPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const trip = await getPublicTrip(slug);

    if (!trip) {
        notFound();
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
                <div className="h-64 bg-gray-900 relative">
                    {trip.cover_image && (
                        <img
                            src={trip.cover_image}
                            alt={trip.title}
                            className="w-full h-full object-cover opacity-60"
                        />
                    )}
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                        <h1 className="text-4xl font-bold text-white mb-2">{trip.title}</h1>
                        <p className="text-gray-200">
                            Created by {trip.user.name} • {new Date(trip.start_date).toLocaleDateString()} - {new Date(trip.end_date).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-8">
                {trip.stops.map((stop) => (
                    <div key={stop.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                            <h3 className="text-xl font-bold text-gray-900">
                                {stop.city_name}, {stop.country}
                            </h3>
                            <p className="text-sm text-gray-500">
                                {new Date(stop.arrival_date).toLocaleDateString()} - {new Date(stop.departure_date).toLocaleDateString()}
                            </p>
                        </div>
                        <div className="p-6 space-y-4">
                            {stop.activities.length > 0 ? (
                                stop.activities.map((ta) => (
                                    <div key={ta.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                                        <div className="h-16 w-16 bg-gray-200 rounded-md flex-shrink-0 overflow-hidden">
                                            {ta.activity.image_url && (
                                                <img
                                                    src={ta.activity.image_url}
                                                    alt={ta.activity.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            )}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">{ta.activity.name}</h4>
                                            <p className="text-sm text-gray-500">{ta.activity.description}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500 italic">No activities listed.</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
