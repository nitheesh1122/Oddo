"use client";

import { Layout, Input, Button, Card, Typography, Row, Col, Empty, Tag } from "antd";
import { SearchOutlined, EnvironmentOutlined, PlusOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

export default function CitySearchResults({ cities, query, tripId, addCityAction }: {
    cities: any[];
    query: string;
    tripId?: string;
    addCityAction: (cityId: string) => Promise<void>;
}) {
    const router = useRouter();

    return (
        <Content style={{ padding: "48px 24px", maxWidth: 1200, margin: "0 auto" }}>
            <Title level={2} style={{ marginBottom: 32, color: "#002B11" }}>Find a City</Title>

            <div className="mb-8">
                <div style={{ display: "flex", gap: 16 }}>
                    <Input
                        size="large"
                        name="q"
                        defaultValue={query}
                        placeholder="Search by city or country..."
                        prefix={<SearchOutlined />}
                        style={{ flex: 1, borderRadius: 8 }}
                        autoFocus
                        onChange={(e) => {
                            const value = e.target.value;
                            // Simple debounce
                            const timeoutId = setTimeout(() => {
                                router.push(`/search/cities?q=${value}&tripId=${tripId || ""}`);
                            }, 500);
                            return () => clearTimeout(timeoutId);
                        }}
                    />
                </div>
            </div>

            {cities.length > 0 ? (
                <Row gutter={[24, 24]}>
                    {cities.map((city) => (
                        <Col xs={24} sm={12} md={8} key={city.id}>
                            <Card
                                hoverable
                                cover={
                                    <div style={{ height: 200, background: "#f0f0f0", position: "relative" }}>
                                        <img
                                            src={city.image_url || "https://via.placeholder.com/400"}
                                            alt={city.name}
                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                        <div style={{ position: "absolute", top: 12, right: 12 }}>
                                            <Tag color="gold">${city.cost_index}/5</Tag>
                                        </div>
                                    </div>
                                }
                                style={{ borderRadius: 12, overflow: "hidden" }}
                                actions={[
                                    tripId ? (
                                        <Button
                                            type="primary"
                                            block
                                            icon={<PlusOutlined />}
                                            onClick={() => addCityAction(city.id)}
                                        >
                                            Add to Trip
                                        </Button>
                                    ) : (
                                        <Button disabled block>Select a Trip First</Button>
                                    )
                                ]}
                            >
                                <Card.Meta
                                    title={
                                        <div style={{ display: "flex", alignItems: "center" }}>
                                            <EnvironmentOutlined style={{ marginRight: 8, color: "#00EB5B" }} />
                                            {city.name}
                                        </div>
                                    }
                                    description={
                                        <div>
                                            <Text type="secondary" style={{ display: "block", marginBottom: 8 }}>{city.country}</Text>
                                            <Paragraph ellipsis={{ rows: 3 }} style={{ fontSize: 13 }}>
                                                {city.description}
                                            </Paragraph>
                                        </div>
                                    }
                                />
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : query ? (
                <Empty description={`No cities found matching "${query}"`} />
            ) : (
                <div style={{ textAlign: "center", marginTop: 64, color: "#8c8c8c" }}>
                    <EnvironmentOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                    <Paragraph>Start typing to search for your next destination</Paragraph>
                </div>
            )}
        </Content>
    );
}
