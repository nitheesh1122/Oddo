"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Layout, Card, Avatar, Typography, Button, Tabs, Row, Col, Statistic, Empty, Space } from "antd";
import { UserOutlined, EditOutlined, LockOutlined, DeleteOutlined, CalendarOutlined } from "@ant-design/icons";

const { Content } = Layout;
const { Title, Text } = Typography;

export default function ProfilePage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);

    if (status === "loading") {
        return null;
    }

    if (!session) {
        return null;
    }

    const items = [
        {
            key: "upcoming",
            label: "Upcoming Trips",
            children: (
                <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No upcoming trips found"
                />
            ),
        },
        {
            key: "previous",
            label: "Previous Trips",
            children: (
                <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No previous trips found"
                />
            ),
        },
    ];

    return (
        <Content style={{ padding: "48px 24px", maxWidth: 1200, margin: "0 auto" }}>
            <Row gutter={[32, 32]}>
                {/* User Details Section */}
                <Col xs={24} md={8}>
                    <Card
                        style={{ borderRadius: 12, textAlign: "center" }}
                        cover={
                            <div style={{ height: 120, background: "#002B11", borderRadius: "12px 12px 0 0" }}></div>
                        }
                    >
                        <div style={{ marginTop: -60, marginBottom: 16 }}>
                            <Avatar
                                size={100}
                                icon={<UserOutlined />}
                                src={session.user?.image}
                                style={{ backgroundColor: "#00EB5B", color: "#002B11", border: "4px solid white" }}
                            />
                        </div>
                        <Title level={3} style={{ margin: 0 }}>{session.user?.name}</Title>
                        <Text type="secondary">{session.user?.email}</Text>

                        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
                            <Button icon={<EditOutlined />} block>Edit Profile</Button>
                            <Button icon={<LockOutlined />} block>Change Password</Button>
                            <Button icon={<DeleteOutlined />} danger block>Delete Account</Button>
                        </div>
                    </Card>
                </Col>

                {/* Trips Section */}
                <Col xs={24} md={16}>
                    <Card style={{ borderRadius: 12, minHeight: 400 }}>
                        <Tabs defaultActiveKey="upcoming" items={items} size="large" />
                    </Card>
                </Col>
            </Row>
        </Content>
    );
}
