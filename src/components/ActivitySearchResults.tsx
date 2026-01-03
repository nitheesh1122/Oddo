"use client";

import { Layout, Input, Button, Card, Typography, Row, Col, Empty, Tag, Space } from "antd";
import { SearchOutlined, PlusOutlined, ClockCircleOutlined, DollarOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

export default function ActivitySearchResults({ activities, query, tripId, stopId, cityId, addActivityAction }: {
    activities: any[];
    query: string;
    tripId?: string;
    stopId?: string;
    cityId?: string;
    addActivityAction: (activityId: string) => Promise<void>;
}) {
    const router = useRouter();

    return (
        <Content style={{ padding: "48px 24px", maxWidth: 1200, margin: "0 auto" }}>
            <Title level={2} style={{ marginBottom: 32, color: "#002B11" }}>Find Activities</Title>

            <form
                className="mb-8"
                onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const q = formData.get("q");
                    router.push(`/search/activities?q=${q}&tripId=${tripId || ""}&stopId=${stopId || ""}&cityId=${cityId || ""}`);
                }}
            >
                <div style={{ display: "flex", gap: 16 }}>
                    <Input
                        size="large"
                        name="q"
                        defaultValue={query}
                        placeholder="Search activities..."
                        prefix={<SearchOutlined />}
                        style={{ flex: 1, borderRadius: 8 }}
                        autoFocus
                    />
                    <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        style={{ width: 120, borderRadius: 8 }}
                    >
                        Search
                    </Button>
                </div>
            </form>

            {activities.length > 0 ? (
                <Row gutter={[24, 24]}>
                    {activities.map((activity) => (
                        <Col xs={24} sm={12} md={8} key={activity.id}>
                            <Card
                                hoverable
                                cover={
                                    <div style={{ height: 200, background: "#f0f0f0", position: "relative" }}>
                                        <img
                                            src={activity.image_url || "https://via.placeholder.com/400"}
                                            alt={activity.name}
                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                        <div style={{ position: "absolute", top: 12, right: 12 }}>
                                            <Tag color="green" icon={<DollarOutlined />}>{activity.cost}</Tag>
                                        </div>
                                    </div>
                                }
                                style={{ borderRadius: 12, overflow: "hidden" }}
                                actions={[
                                    tripId && stopId ? (
                                        <Button
                                            type="primary"
                                            block
                                            icon={<PlusOutlined />}
                                            onClick={() => addActivityAction(activity.id)}
                                        >
                                            Add to Itinerary
                                        </Button>
                                    ) : (
                                        <Button disabled block>Select a Trip Stop First</Button>
                                    )
                                ]}
                            >
                                <Card.Meta
                                    title={
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "70%" }}>{activity.name}</span>
                                            <Tag color="blue" style={{ marginRight: 0 }}>{activity.type}</Tag>
                                        </div>
                                    }
                                    description={
                                        <div>
                                            <Text type="secondary" style={{ display: "block", marginBottom: 8, fontSize: 12 }}>
                                                {activity.city_rel?.name}, {activity.city_rel?.country} • <ClockCircleOutlined /> {activity.duration} mins
                                            </Text>
                                            <Paragraph ellipsis={{ rows: 3 }} style={{ fontSize: 13 }}>
                                                {activity.description}
                                            </Paragraph>
                                        </div>
                                    }
                                />
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : (
                <Empty description="No activities found. Try searching for something else." />
            )}
        </Content>
    );
}
