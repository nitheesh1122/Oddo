import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Layout, Input, Button, Card, Typography, Row, Col, Empty, Tag } from "antd";
import { SearchOutlined, EnvironmentOutlined, PlusOutlined } from "@ant-design/icons";
import CitySearchResults from "@/components/CitySearchResults";

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

async function getCities(query: string) {
    if (!query) return [];
    return await prisma.city.findMany({
        where: {
            OR: [
                { name: { contains: query } },
                { country: { contains: query } },
            ],
        },
    });
}

export default async function CitySearchPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; tripId?: string }>;
}) {
    const { q, tripId } = await searchParams;
    const query = q || "";
    const cities = await getCities(query);

    async function addCityToTrip(cityId: string) {
        "use server";
        if (!tripId) return;

        const city = await prisma.city.findUnique({ where: { id: cityId } });
        if (!city) return;

        const count = await prisma.tripStop.count({ where: { trip_id: tripId } });

        await prisma.tripStop.create({
            data: {
                trip_id: tripId,
                city_id: city.id,
                city_name: city.name,
                country: city.country,
                arrival_date: new Date(),
                departure_date: new Date(),
                order_index: count,
            },
        });

        redirect(`/trips/${tripId}/itinerary`);
    }

    return (
        <CitySearchResults
            cities={cities}
            query={query}
            tripId={tripId}
            addCityAction={addCityToTrip}
        />
    );
}
