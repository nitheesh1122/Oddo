"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { Layout, Typography, Button, Card, Row, Col, Tabs, Empty, Tag, Spin, Popconfirm, message } from "antd";
import { PlusOutlined, CalendarOutlined, EnvironmentOutlined, DeleteOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const { Content } = Layout;
const { Title, Text } = Typography;

interface Trip {
    id: string;
    title: string;
    start_date: string;
    end_date: string;
    cover_image?: string;
    stops: any[];
}

export default function MyTripsPage() {
    const { data: session, status } = useSession();
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        } else if (status === "authenticated") {
            fetchTrips();
        }
    }, [status, router]);

    const fetchTrips = async () => {
        try {
            const res = await fetch("/api/trips");
            if (res.ok) {
                const data = await res.json();
                setTrips(data);
            }
        } catch (error) {
            console.error("Failed to fetch trips", error);
        } finally {
            setLoading(false);
        }
    };

    if (status === "loading" || loading) {
        return (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
                <Spin size="large" />
            </div>
        );
    }

    const now = new Date();
    const ongoingTrips = trips.filter(
        (trip) => new Date(trip.start_date) <= now && new Date(trip.end_date) >= now
    );
    const upcomingTrips = trips.filter((trip) => new Date(trip.start_date) > now);
    const completedTrips = trips.filter((trip) => new Date(trip.end_date) < now);

    const handleDelete = async (tripId: string) => {
        try {
            const res = await fetch(`/api/trips/${tripId}`, {
                method: "DELETE",
            });
            if (res.ok) {
                message.success("Trip deleted successfully");
                fetchTrips(); // Refresh the list
            } else {
                message.error("Failed to delete trip");
            }
        } catch (error) {
            message.error("An error occurred");
        }
    };

    const TripList = ({ trips }: { trips: Trip[] }) => {
        if (trips.length === 0) {
            return <Empty description="No trips found" />;
        }
        return (
            <Row gutter={[24, 24]}>
                {trips.map((trip) => (
                    <Col xs={24} sm={12} md={8} key={trip.id}>
                        <Card
                            hoverable
                            cover={
                                <div style={{ height: 180, background: "#002B11", position: "relative", overflow: "hidden" }}>
                                    {trip.cover_image ? (
                                        <img alt={trip.title} src={trip.cover_image} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                    ) : (
                                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "rgba(255,255,255,0.2)" }}>
                                            <EnvironmentOutlined style={{ fontSize: 48 }} />
                                        </div>
                                    )}
                                </div>
                            }
                            actions={[
                                <Link key="view" href={`/trips/${trip.id}/itinerary`}>View</Link>,
                                <Popconfirm
                                    key="delete"
                                    title="Delete the trip"
                                    description="Are you sure to delete this trip?"
                                    onConfirm={() => handleDelete(trip.id)}
                                    okText="Yes"
                                    cancelText="No"
                                >
                                    <span style={{ color: "#ff4d4f", cursor: "pointer" }}><DeleteOutlined /> Delete</span>
                                </Popconfirm>
                            ]}
                            style={{ borderRadius: 12, overflow: "hidden" }}
                        >
                            <Card.Meta
                                title={trip.title}
                                description={
                                    <div style={{ marginTop: 8 }}>
                                        <div style={{ display: "flex", alignItems: "center", marginBottom: 4 }}>
                                            <CalendarOutlined style={{ marginRight: 8 }} />
                                            <Text type="secondary" style={{ fontSize: 12 }}>
                                                {new Date(trip.start_date).toLocaleDateString()} - {new Date(trip.end_date).toLocaleDateString()}
                                            </Text>
                                        </div>
                                        <Tag color="blue">{trip.stops.length} Stops</Tag>
                                    </div>
                                }
                            />
                        </Card>
                    </Col>
                ))}
            </Row>
        );
    };

    const items = [
        {
            key: "upcoming",
            label: `Upcoming (${upcomingTrips.length})`,
            children: <TripList trips={upcomingTrips} />,
        },
        {
            key: "ongoing",
            label: `Ongoing (${ongoingTrips.length})`,
            children: <TripList trips={ongoingTrips} />,
        },
        {
            key: "completed",
            label: `Completed (${completedTrips.length})`,
            children: <TripList trips={completedTrips} />,
        },
    ];

    return (
        <Content style={{ padding: "48px 24px", maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                <Title level={2} style={{ margin: 0, color: "#002B11" }}>My Trips</Title>
                <Link href="/trips/create">
                    <Button type="primary" icon={<PlusOutlined />} size="large">
                        Plan New Trip
                    </Button>
                </Link>
            </div>

            <Tabs defaultActiveKey="upcoming" items={items} size="large" />
        </Content>
    );
}
