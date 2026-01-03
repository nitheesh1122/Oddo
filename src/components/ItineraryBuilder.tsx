"use client";

import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import Link from "next/link";
import { Layout, Typography, Button, Card, Tag, Space, Divider, Empty, Avatar, Segmented, message } from "antd";
import {
    CalendarOutlined,
    EnvironmentOutlined,
    PlusOutlined,
    SaveOutlined,
    DollarOutlined,
    ClockCircleOutlined,
    AppstoreOutlined,
    UnorderedListOutlined,
    ShareAltOutlined,
    DeleteOutlined,
    DragOutlined
} from "@ant-design/icons";
import dayjs from "dayjs";
import ItineraryDayView from "./ItineraryDayView";
import TripMapWrapper from "./TripMapWrapper";

const { Title, Text, Paragraph } = Typography;

export default function ItineraryBuilder({ trip }: { trip: any }) {
    const [stops, setStops] = useState(trip.stops);
    const [viewMode, setViewMode] = useState<string | number>("Builder");

    const onDragEnd = (result: any) => {
        if (!result.destination) return;
        // TODO: Implement reordering logic and API call
        console.log("Dragged", result);
    };

    return (
        <div style={{ padding: "24px", maxWidth: 1200, margin: "0 auto" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                <div>
                    <Title level={2} style={{ margin: 0, color: "#002B11" }}>{trip.title}</Title>
                    <Space style={{ color: "#595959" }}>
                        <CalendarOutlined />
                        <Text type="secondary">
                            {new Date(trip.start_date).toLocaleDateString()} - {new Date(trip.end_date).toLocaleDateString()}
                        </Text>
                    </Space>
                </div>
                <Space>
                    <Segmented
                        options={[
                            { label: 'Builder', value: 'Builder', icon: <AppstoreOutlined /> },
                            { label: 'Day View', value: 'Day View', icon: <UnorderedListOutlined /> },
                            { label: 'Map View', value: 'MapView', icon: <EnvironmentOutlined /> },
                        ]}
                        value={viewMode}
                        onChange={setViewMode}
                        size="large"
                    />
                    <Divider type="vertical" />
                    <Link href={`/trips/${trip.id}/calendar`}>
                        <Button icon={<CalendarOutlined />}>Calendar</Button>
                    </Link>
                    <Link href={`/trips/${trip.id}/budget`}>
                        <Button icon={<DollarOutlined />}>Budget</Button>
                    </Link>
                    <Button icon={<SaveOutlined />} onClick={() => message.success("Itinerary saved!")}>Save</Button>
                    <Button type="primary" icon={<ShareAltOutlined />}>Share</Button>
                </Space>
            </div>

            {viewMode === 'Day View' && (
                <ItineraryDayView trip={trip} />
            )}

            {viewMode === 'MapView' && (
                <div style={{ height: "600px", width: "100%", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
                    <TripMapWrapper stops={stops} />
                </div>
            )}

            {viewMode === 'Builder' && (
                <DragDropContext onDragEnd={onDragEnd}>
                    <Space direction="vertical" size="large" style={{ width: "100%" }}>
                        {stops.map((stop: any, index: number) => (
                            <Card
                                key={stop.id}
                                title={
                                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                        <div style={{ cursor: "grab" }}><DragOutlined /></div>
                                        <EnvironmentOutlined style={{ color: "#00EB5B" }} />
                                        <Text strong style={{ fontSize: 18 }}>{stop.city?.name || `Stop ${index + 1}`}</Text>
                                        <Tag color="blue">{dayjs(stop.arrival_date).format("MMM D")} - {dayjs(stop.departure_date).format("MMM D")}</Tag>
                                    </div>
                                }
                                extra={
                                    <Space>
                                        <Link href={`/search/activities?tripId=${trip.id}&stopId=${stop.id}&cityId=${stop.city_id}`}>
                                            <Button type="link" size="small" icon={<PlusOutlined />}>Add Activity</Button>
                                        </Link>
                                        <Button type="text" danger icon={<DeleteOutlined />} />
                                    </Space>
                                }
                                style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
                                headStyle={{ background: "#FAFAFA", borderBottom: "1px solid #f0f0f0" }}
                            >
                                <Droppable droppableId={stop.id}>
                                    {(provided) => (
                                        <div
                                            {...provided.droppableProps}
                                            ref={provided.innerRef}
                                            style={{ minHeight: 100 }}
                                        >
                                            {stop.activities.length > 0 ? (
                                                <Space direction="vertical" style={{ width: "100%" }}>
                                                    {stop.activities.map((tripActivity: any, actIndex: number) => (
                                                        <Draggable
                                                            key={tripActivity.id}
                                                            draggableId={tripActivity.id}
                                                            index={actIndex}
                                                        >
                                                            {(provided) => (
                                                                <div
                                                                    ref={provided.innerRef}
                                                                    {...provided.draggableProps}
                                                                    {...provided.dragHandleProps}
                                                                >
                                                                    <Card
                                                                        size="small"
                                                                        hoverable
                                                                        style={{ borderRadius: 8, border: "1px solid #f0f0f0" }}
                                                                        bodyStyle={{ padding: 12, display: "flex", alignItems: "start" }}
                                                                    >
                                                                        <div style={{ width: 64, height: 64, borderRadius: 6, overflow: "hidden", marginRight: 16, flexShrink: 0, background: "#f5f5f5" }}>
                                                                            {tripActivity.activity.image_url ? (
                                                                                <img
                                                                                    src={tripActivity.activity.image_url}
                                                                                    alt={tripActivity.activity.name}
                                                                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                                                />
                                                                            ) : (
                                                                                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#ccc" }}>
                                                                                    <EnvironmentOutlined />
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <div style={{ flex: 1 }}>
                                                                            <Text strong style={{ fontSize: 16 }}>{tripActivity.activity.name}</Text>
                                                                            <Paragraph type="secondary" ellipsis={{ rows: 2 }} style={{ fontSize: 13, margin: "4px 0" }}>
                                                                                {tripActivity.activity.description}
                                                                            </Paragraph>
                                                                            <Space size="small">
                                                                                <Tag color="blue" icon={<ClockCircleOutlined />}>{tripActivity.activity.duration} mins</Tag>
                                                                                <Tag color="green" icon={<DollarOutlined />}>${tripActivity.activity.cost}</Tag>
                                                                            </Space>
                                                                        </div>
                                                                    </Card>
                                                                </div>
                                                            )}
                                                        </Draggable>
                                                    ))}
                                                </Space>
                                            ) : (
                                                <Empty
                                                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                                                    description="No activities yet"
                                                >
                                                    <Text type="secondary" style={{ fontSize: 12 }}>Drag activities here or click Add Activity</Text>
                                                </Empty>
                                            )}
                                            {provided.placeholder}
                                        </div>
                                    )}
                                </Droppable>
                            </Card>
                        ))}

                        {/* Add Stop Button */}
                        <Link href={`/search/cities?tripId=${trip.id}`} style={{ display: "block" }}>
                            <Button
                                type="dashed"
                                block
                                size="large"
                                icon={<PlusOutlined />}
                                style={{ height: 64, borderRadius: 12, fontSize: 16, color: "#8c8c8c" }}
                            >
                                Add Another City / Stop
                            </Button>
                        </Link>
                    </Space>
                </DragDropContext>
            )}
        </div>
    );
}
