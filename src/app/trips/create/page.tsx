"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Form, Input, DatePicker, Button, Card, Typography, message, Layout } from "antd";
import { CalendarOutlined, EditOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Content } = Layout;
const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { TextArea } = Input;

export default function CreateTripPage() {
    const router = useRouter();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values: any) => {
        setLoading(true);
        try {
            const [startDate, endDate] = values.dates;

            const res = await fetch("/api/trips", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: values.title,
                    description: values.description,
                    startDate: startDate.toISOString(),
                    endDate: endDate.toISOString(),
                }),
            });

            if (res.ok) {
                const trip = await res.json();
                message.success("Trip created successfully!");
                router.push(`/trips/${trip.id}/itinerary`);
            } else {
                const data = await res.json();
                message.error(data.message || "Failed to create trip");
            }
        } catch (error) {
            message.error("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Content style={{ padding: "48px 24px", minHeight: "calc(100vh - 64px)", background: "#f0f2f5" }}>
            <div style={{ maxWidth: 600, margin: "0 auto" }}>
                <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <Title level={2} style={{ color: "#002B11" }}>Plan a New Adventure</Title>
                    <Text type="secondary">Start by giving your trip a name and picking dates.</Text>
                </div>

                <Card bordered={false} style={{ borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
                    <Form
                        layout="vertical"
                        onFinish={onFinish}
                        size="large"
                        requiredMark="optional"
                        form={form}
                    >
                        <Form.Item
                            name="title"
                            label="Trip Title"
                            rules={[{ required: true, message: "Please give your trip a name" }]}
                        >
                            <Input prefix={<EditOutlined />} placeholder="e.g., Summer in Italy" />
                        </Form.Item>

                        <Form.Item
                            name="dates"
                            label="Trip Dates"
                            rules={[{ required: true, message: "Please select start and end dates" }]}
                        >
                            <RangePicker
                                style={{ width: "100%" }}
                                format="YYYY-MM-DD"
                                disabledDate={(current) => current && current < dayjs().startOf('day')}
                            />
                        </Form.Item>

                        <Form.Item
                            name="description"
                            label="Description (Optional)"
                        >
                            <TextArea
                                placeholder="What's this trip about?"
                                rows={4}
                                showCount
                                maxLength={500}
                            />
                        </Form.Item>

                        <Form.Item style={{ marginTop: 24, marginBottom: 0 }}>
                            <Button type="primary" htmlType="submit" block loading={loading} style={{ height: 48, fontSize: 16 }}>
                                Start Planning
                            </Button>
                        </Form.Item>
                    </Form>
                </Card>
            </div>
        </Content>
    );
}
