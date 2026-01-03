"use client";

import { Layout, Card, Typography, Timeline, Tag, Space, Divider, Empty } from "antd";
import { ClockCircleOutlined, EnvironmentOutlined, CarOutlined, HomeOutlined } from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;

export default function ItineraryDayView({ trip }: { trip: any }) {
    // Helper to group activities by date
    const getDays = () => {
        const days: Record<string, any[]> = {};

        // Initialize days between start and end date
        let currentDate = new Date(trip.start_date);
        const endDate = new Date(trip.end_date);

        while (currentDate <= endDate) {
            const dateStr = currentDate.toISOString().split('T')[0];
            days[dateStr] = [];
            currentDate.setDate(currentDate.getDate() + 1);
        }

        // Add activities to days
        trip.stops.forEach((stop: any) => {
            stop.activities.forEach((ta: any) => {
                const dateStr = ta.date ? new Date(ta.date).toISOString().split('T')[0] : null;
                if (dateStr && days[dateStr]) {
                    days[dateStr].push({
                        type: 'activity',
                        data: ta,
                        time: ta.time || "00:00"
                    });
                }
            });

            // Add travel/stay info (simplified logic)
            const arrivalStr = new Date(stop.arrival_date).toISOString().split('T')[0];
            if (days[arrivalStr]) {
                days[arrivalStr].push({
                    type: 'arrival',
                    data: stop,
                    time: "08:00" // Mock arrival time
                });
            }
        });

        // Sort events by time within each day
        Object.keys(days).forEach(date => {
            days[date].sort((a, b) => a.time.localeCompare(b.time));
        });

        return days;
    };

    const days = getDays();

    return (
        <div style={{ padding: "24px 0" }}>
            {Object.entries(days).map(([date, events], index) => (
                <Card
                    key={date}
                    title={`Day ${index + 1} - ${new Date(date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}`}
                    style={{ marginBottom: 24, borderRadius: 12 }}
                    headStyle={{ background: "#f0f2f5", borderBottom: "1px solid #e8e8e8" }}
                >
                    {events.length > 0 ? (
                        <Timeline mode="left">
                            {events.map((event: any, idx: number) => (
                                <Timeline.Item
                                    key={idx}
                                    label={event.time}
                                    color={event.type === 'arrival' ? 'blue' : 'green'}
                                    dot={event.type === 'arrival' ? <CarOutlined /> : <EnvironmentOutlined />}
                                >
                                    {event.type === 'arrival' ? (
                                        <div>
                                            <Text strong>Arrive in {event.data.city_name}</Text>
                                            <br />
                                            <Text type="secondary">Check-in at accommodation</Text>
                                        </div>
                                    ) : (
                                        <div style={{ display: "flex", gap: 16 }}>
                                            {event.data.activity.image_url && (
                                                <img
                                                    src={event.data.activity.image_url}
                                                    alt={event.data.activity.name}
                                                    style={{ width: 80, height: 60, objectFit: "cover", borderRadius: 8 }}
                                                />
                                            )}
                                            <div>
                                                <Text strong>{event.data.activity.name}</Text>
                                                <Paragraph type="secondary" style={{ margin: 0, fontSize: 13 }}>
                                                    {event.data.activity.description}
                                                </Paragraph>
                                                <Space size="small" style={{ marginTop: 4 }}>
                                                    <Tag icon={<ClockCircleOutlined />}>{event.data.activity.duration}m</Tag>
                                                    <Tag color="green">${event.data.activity.cost}</Tag>
                                                </Space>
                                            </div>
                                        </div>
                                    )}
                                </Timeline.Item>
                            ))}
                        </Timeline>
                    ) : (
                        <Empty description="No activities planned for this day" image={Empty.PRESENTED_IMAGE_SIMPLE} />
                    )}
                </Card>
            ))}
        </div>
    );
}
