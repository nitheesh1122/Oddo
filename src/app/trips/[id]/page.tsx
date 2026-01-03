import prisma from "@/lib/prisma";
import { Layout, Typography, Row, Col, Card, Button, Space, Statistic } from "antd";
import { CalendarOutlined, DollarOutlined, UnorderedListOutlined, ShoppingOutlined, EnvironmentOutlined } from "@ant-design/icons";
import Link from "next/link";
import WeatherWidget from "@/components/WeatherWidget";
import TripMapWrapper from "@/components/TripMapWrapper";

const { Content } = Layout;
const { Title, Text } = Typography;

async function getTrip(id: string) {
    return await prisma.trip.findUnique({
        where: { id },
        include: {
            stops: {
                include: {
                    city: true,
                    activities: { include: { activity: true } }
                },
                orderBy: { order_index: 'asc' }
            }
        }
    });
}

export default async function TripDashboard({ params }: { params: { id: string } }) {
    const trip = await getTrip(params.id);

    if (!trip) return <div>Trip not found</div>;

    const firstCity = trip.stops[0]?.city?.name || "Paris"; // Default to Paris if no stops

    return (
        <Content style={{ padding: "48px 24px", maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ marginBottom: 32 }}>
                <Title level={1} style={{ margin: 0, color: "#002B11" }}>{trip.title}</Title>
                <Text type="secondary" style={{ fontSize: 18 }}>
                    {new Date(trip.start_date).toLocaleDateString()} - {new Date(trip.end_date).toLocaleDateString()}
                </Text>
            </div>

            <Row gutter={[24, 24]}>
                {/* Weather Widget */}
                <Col xs={24} md={8}>
                    <WeatherWidget city={firstCity} />
                </Col>

                {/* Quick Stats */}
                <Col xs={24} md={16}>
                    <Row gutter={[16, 16]}>
                        <Col span={12}>
                            <Card bordered={false} style={{ borderRadius: 12, background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                                <Statistic
                                    title="Days to Go"
                                    value={Math.max(0, Math.ceil((new Date(trip.start_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)))}
                                    prefix={<CalendarOutlined style={{ color: "#00EB5B" }} />}
                                />
                            </Card>
                        </Col>
                        <Col span={12}>
                            <Card bordered={false} style={{ borderRadius: 12, background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                                <Statistic
                                    title="Stops Planned"
                                    value={trip.stops.length}
                                    prefix={<EnvironmentOutlined style={{ color: "#1890FF" }} />}
                                />
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>

            <Title level={3} style={{ marginTop: 48, marginBottom: 24 }}>Trip Tools</Title>
            <Row gutter={[24, 24]}>
                <Col xs={24} sm={12} md={6}>
                    <Link href={`/trips/${trip.id}/itinerary`}>
                        <Card hoverable style={{ borderRadius: 12, textAlign: "center", height: "100%" }}>
                            <UnorderedListOutlined style={{ fontSize: 32, color: "#00EB5B", marginBottom: 16 }} />
                            <Title level={4}>Itinerary</Title>
                            <Text type="secondary">Plan your daily activities</Text>
                        </Card>
                    </Link>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Link href={`/trips/${trip.id}/budget`}>
                        <Card hoverable style={{ borderRadius: 12, textAlign: "center", height: "100%" }}>
                            <DollarOutlined style={{ fontSize: 32, color: "#FAAD14", marginBottom: 16 }} />
                            <Title level={4}>Budget</Title>
                            <Text type="secondary">Track your expenses</Text>
                        </Card>
                    </Link>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Link href={`/trips/${trip.id}/calendar`}>
                        <Card hoverable style={{ borderRadius: 12, textAlign: "center", height: "100%" }}>
                            <CalendarOutlined style={{ fontSize: 32, color: "#1890FF", marginBottom: 16 }} />
                            <Title level={4}>Calendar</Title>
                            <Text type="secondary">View schedule</Text>
                        </Card>
                    </Link>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Link href={`/trips/${trip.id}/packing`}>
                        <Card hoverable style={{ borderRadius: 12, textAlign: "center", height: "100%" }}>
                            <ShoppingOutlined style={{ fontSize: 32, color: "#FF4D4F", marginBottom: 16 }} />
                            <Title level={4}>Packing List</Title>
                            <Text type="secondary">Don't forget anything</Text>
                        </Card>
                    </Link>
                </Col>
            </Row>

            <div style={{ marginTop: 48, height: 400, borderRadius: 12, overflow: "hidden" }}>
                <TripMapWrapper stops={trip.stops} />
            </div>
        </Content>
    );
}
