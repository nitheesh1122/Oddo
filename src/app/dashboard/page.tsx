"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Layout, Typography, Button, Card, Row, Col, Spin, Empty, Tag } from "antd";
import { PlusOutlined, CalendarOutlined, EnvironmentOutlined } from "@ant-design/icons";

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

interface Trip {
  id: string;
  title: string;
  start_date: string;
  end_date: string;
  cover_image?: string;
  city_names?: string[]; // Derived from stops
}

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "authenticated") {
      fetchTrips();
    } else if (status === "unauthenticated") {
      setLoading(false);
    }
  }, [status]);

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

  if (status === "loading") {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <Content style={{ padding: "48px", maxWidth: 1200, margin: "0 auto" }}>
      {/* Hero Section */}
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <Title level={1} style={{ color: "#002B11", marginBottom: 16 }}>
          Welcome back, {session?.user?.name?.split(" ")[0] || "Traveler"}!
        </Title>
        <Paragraph style={{ fontSize: 18, color: "#595959", marginBottom: 32 }}>
          Ready to plan your next adventure?
        </Paragraph>
        <Link href="/trips/create">
          <Button type="primary" size="large" icon={<PlusOutlined />} style={{ height: 48, padding: "0 32px", fontSize: 16 }}>
            Plan a New Trip
          </Button>
        </Link>
      </div>

      {/* Recent Trips Section */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <Title level={3} style={{ margin: 0 }}>Your Recent Trips</Title>
          {trips.length > 0 && (
            <Link href="/trips">
              <Button type="link">View All Trips</Button>
            </Link>
          )}
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: 40 }}>
            <Spin />
          </div>
        ) : trips.length > 0 ? (
          <Row gutter={[24, 24]}>
            {trips.slice(0, 3).map((trip) => (
              <Col xs={24} sm={12} md={8} key={trip.id}>
                <Link href={`/trips/${trip.id}/itinerary`}>
                  <Card
                    hoverable
                    cover={
                      <div style={{ height: 200, background: "#002B11", position: "relative", overflow: "hidden" }}>
                        {trip.cover_image ? (
                          <img alt={trip.title} src={trip.cover_image} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        ) : (
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "rgba(255,255,255,0.2)" }}>
                            <EnvironmentOutlined style={{ fontSize: 48 }} />
                          </div>
                        )}
                        <div style={{ position: "absolute", top: 12, right: 12 }}>
                          <Tag color="orange">Upcoming</Tag>
                        </div>
                      </div>
                    }
                    style={{ height: "100%", borderRadius: 12, overflow: "hidden" }}
                    bodyStyle={{ padding: 20 }}
                  >
                    <Title level={4} style={{ marginBottom: 8, marginTop: 0 }}>{trip.title}</Title>
                    <div style={{ display: "flex", alignItems: "center", color: "#8c8c8c", marginBottom: 12 }}>
                      <CalendarOutlined style={{ marginRight: 8 }} />
                      <Text type="secondary">
                        {new Date(trip.start_date).toLocaleDateString()} - {new Date(trip.end_date).toLocaleDateString()}
                      </Text>
                    </div>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        ) : (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="No trips planned yet"
          >
            <Link href="/trips/create">
              <Button type="primary">Create Your First Trip</Button>
            </Link>
          </Empty>
        )}
      </div>
    </Content>
  );
}
