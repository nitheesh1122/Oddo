import prisma from "@/lib/prisma";
import Link from "next/link";

async function getSharedTrips() {
    return await prisma.sharedTrip.findMany({
        include: {
            trip: {
                include: {
                    user: true,
                    stops: true,
                },
            },
        },
        orderBy: { created_at: "desc" },
    });
}

export default async function CommunityPage() {
    const sharedTrips = await getSharedTrips();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Community Trips</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sharedTrips.map((shared) => (
                    <div key={shared.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition">
                        <div className="h-48 bg-gray-200 relative">
                            {shared.trip.cover_image ? (
                                <img
                                    src={shared.trip.cover_image}
                                    alt={shared.trip.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                                    No Image
                                </div>
                            )}
                            <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                by {shared.trip.user.name}
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{shared.trip.title}</h3>
                            <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                                {shared.trip.description || "No description provided."}
                            </p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-500">
                                    {shared.trip.stops.length} Cities
                                </span>
                                <Link
                                    href={`/share/${shared.public_slug}`}
                                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                                >
                                    View Itinerary
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}

                {sharedTrips.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                        No shared trips yet. Be the first to share yours!
                    </div>
                )}
            </div>
        </div>
    );
}
