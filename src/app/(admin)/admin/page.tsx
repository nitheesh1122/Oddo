import prisma from "@/lib/prisma";
import AdminDashboard from "@/components/AdminDashboard";

async function getStats() {
    const totalUsers = await prisma.user.count();
    const totalTrips = await prisma.trip.count();
    const totalCities = await prisma.city.count();
    const totalActivities = await prisma.activity.count();

    // Mock revenue data
    const revenueData = [
        { name: "Jan", value: 4000 },
        { name: "Feb", value: 3000 },
        { name: "Mar", value: 2000 },
        { name: "Apr", value: 2780 },
        { name: "May", value: 1890 },
        { name: "Jun", value: 2390 },
        { name: "Jul", value: 3490 },
    ];

    const userGrowthData = [
        { name: "Week 1", users: 10 },
        { name: "Week 2", users: 25 },
        { name: "Week 3", users: 45 },
        { name: "Week 4", users: 80 },
    ];

    return {
        counts: {
            users: totalUsers,
            trips: totalTrips,
            cities: totalCities,
            activities: totalActivities,
        },
        revenueData,
        userGrowthData,
    };
}

export default async function AdminPage() {
    const stats = await getStats();

    return <AdminDashboard stats={stats} />;
}
