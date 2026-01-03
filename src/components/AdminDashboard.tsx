"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line,
} from "recharts";
import { Layout, Card, Row, Col, Statistic, Typography } from "antd";
import { UserOutlined, GlobalOutlined, EnvironmentOutlined, ThunderboltOutlined } from "@ant-design/icons";

const { Content } = Layout;
const { Title } = Typography;

export default function AdminDashboard({ stats }: { stats: any }) {
    return (
        <Content style={{ padding: "48px 24px", maxWidth: 1400, margin: "0 auto" }}>
            <Title level={2} style={{ marginBottom: 32, color: "#002B11" }}>Admin Dashboard</Title>

            {/* Stats Cards */}
            <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                        <Statistic
                            title="Total Users"
                            value={stats.counts.users}
                            prefix={<UserOutlined style={{ color: "#00EB5B" }} />}
                            valueStyle={{ color: "#002B11", fontWeight: "bold" }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                        <Statistic
                            title="Total Trips"
                            value={stats.counts.trips}
                            prefix={<GlobalOutlined style={{ color: "#1890FF" }} />}
                            valueStyle={{ color: "#002B11", fontWeight: "bold" }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                        <Statistic
                            title="Cities Covered"
                            value={stats.counts.cities}
                            prefix={<EnvironmentOutlined style={{ color: "#FAAD14" }} />}
                            valueStyle={{ color: "#002B11", fontWeight: "bold" }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                        <Statistic
                            title="Total Activities"
                            value={stats.counts.activities}
                            prefix={<ThunderboltOutlined style={{ color: "#FF4D4F" }} />}
                            valueStyle={{ color: "#002B11", fontWeight: "bold" }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Charts */}
            <Row gutter={[24, 24]}>
                <Col xs={24} lg={12}>
                    <Card title="Revenue Overview" bordered={false} style={{ borderRadius: 12 }}>
                        <div style={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={stats.revenueData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                    <XAxis dataKey="name" stroke="#8c8c8c" />
                                    <YAxis stroke="#8c8c8c" />
                                    <Tooltip
                                        contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                                    />
                                    <Legend />
                                    <Bar dataKey="value" fill="#1890FF" name="Revenue ($)" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>

                <Col xs={24} lg={12}>
                    <Card title="User Growth" bordered={false} style={{ borderRadius: 12 }}>
                        <div style={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={stats.userGrowthData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                    <XAxis dataKey="name" stroke="#8c8c8c" />
                                    <YAxis stroke="#8c8c8c" />
                                    <Tooltip
                                        contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
                                    />
                                    <Legend />
                                    <Line
                                        type="monotone"
                                        dataKey="users"
                                        stroke="#00EB5B"
                                        strokeWidth={3}
                                        dot={{ fill: "#00EB5B", r: 4 }}
                                        activeDot={{ r: 6 }}
                                        name="New Users"
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Content>
    );
}
