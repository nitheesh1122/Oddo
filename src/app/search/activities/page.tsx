import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Layout, Input, Button, Card, Typography, Row, Col, Empty, Tag, Space } from "antd";
import { SearchOutlined, PlusOutlined, ClockCircleOutlined, DollarOutlined } from "@ant-design/icons";
import ActivitySearchResults from "@/components/ActivitySearchResults";

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

async function getActivities(query: string, cityId?: string) {
    const where: any = {};
    if (query) {
        where.name = { contains: query };
    }
    if (cityId) {
        where.city_id = cityId;
    }

    return await prisma.activity.findMany({
        where,
        include: { city_rel: true },
    });
}

export default async function ActivitySearchPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; tripId?: string; stopId?: string; cityId?: string }>;
}) {
    const { q, tripId, stopId, cityId } = await searchParams;
    const query = q || "";
    const activities = await getActivities(query, cityId);

    async function addActivityToTrip(activityId: string) {
        "use server";
        if (!tripId || !stopId) return;

        const activity = await prisma.activity.findUnique({ where: { id: activityId } });
        if (!activity) return;

        await prisma.tripActivity.create({
            data: {
                trip_stop_id: stopId,
                activity_id: activity.id,
                date: new Date(),
                time: "10:00",
            },
        });

        redirect(`/trips/${tripId}/itinerary`);
    }

    return (
        <ActivitySearchResults
            activities={activities}
            query={query}
            tripId={tripId}
            stopId={stopId}
            cityId={cityId}
            addActivityAction={addActivityToTrip}
        />
    );
}
