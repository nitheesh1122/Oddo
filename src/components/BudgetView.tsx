"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import { Layout, Card, Row, Col, Statistic, Table, Typography, Tag } from "antd";
import { DollarOutlined } from "@ant-design/icons";

const { Content } = Layout;
const { Title } = Typography;

export default function BudgetView({ trip }: { trip: any }) {
    // Calculate costs
    const activitiesCost = trip.stops.reduce((acc: number, stop: any) => {
        return acc + stop.activities.reduce((sAcc: number, ta: any) => sAcc + ta.activity.cost, 0);
    }, 0);

    // Mock other costs
    const accommodationCost = trip.stops.length * 150;
    const transportCost = trip.stops.length * 100;
    const foodCost = trip.stops.length * 3 * 50;

    const totalCost = activitiesCost + accommodationCost + transportCost + foodCost;

    const data = [
        { name: "Activities", value: activitiesCost, color: "#1890FF" }, // Turquoise
        { name: "Accommodation", value: accommodationCost, color: "#00EB5B" }, // Green
        { name: "Transport", value: transportCost, color: "#FAAD14" }, // Warning/Yellow
        { name: "Food", value: foodCost, color: "#FF4D4F" }, // Danger/Red
    ];

    const barData = trip.stops.map((stop: any) => ({
        name: stop.city_name,
        Activities: stop.activities.reduce((acc: number, ta: any) => acc + ta.activity.cost, 0),
        Accommodation: 150,
        Transport: 100,
        Food: 150,
    }));

    const columns = [
        {
            title: "Category",
            dataIndex: "category",
            key: "category",
            render: (text: string) => {
                let color = "default";
                if (text === "Activity") color = "blue";
                if (text === "Accommodation") color = "green";
                if (text === "Transport") color = "orange";
                if (text === "Food") color = "red";
                return <Tag color={color}>{text}</Tag>;
            }
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
        },
        {
            title: "Cost",
            dataIndex: "cost",
            key: "cost",
            align: "right" as const,
            render: (cost: number) => `$${cost}`,
        },
    ];

    const dataSource = [
        ...trip.stops.flatMap((stop: any) =>
            stop.activities.map((ta: any) => ({
                key: ta.id,
                category: "Activity",
                description: `${ta.activity.name} (${stop.city_name})`,
                cost: ta.activity.cost,
            }))
        ),
        { key: "acc", category: "Accommodation", description: "Estimated Hotel Costs", cost: accommodationCost },
        { key: "trans", category: "Transport", description: "Estimated Transport Costs", cost: transportCost },
        { key: "food", category: "Food", description: "Estimated Food Costs", cost: foodCost },
    ];

    return (
        <Content style={{ padding: "48px 24px", maxWidth: 1200, margin: "0 auto" }}>
            <Title level={2} style={{ marginBottom: 32, color: "#002B11" }}>Budget Breakdown: {trip.title}</Title>

            <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
                <Col xs={24} md={12}>
                    <Card bordered={false} style={{ borderRadius: 12, height: "100%" }}>
                        <Statistic
                            title="Total Estimated Cost"
                            value={totalCost}
                            precision={2}
                            prefix="$"
                            valueStyle={{ color: "#00EB5B", fontSize: 48, fontWeight: "bold" }}
                        />
                        <div style={{ height: 300, marginTop: 24 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>

                <Col xs={24} md={12}>
                    <Card title="Cost per City" bordered={false} style={{ borderRadius: 12, height: "100%" }}>
                        <div style={{ height: 350 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={barData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                    <XAxis dataKey="name" stroke="#8c8c8c" />
                                    <YAxis stroke="#8c8c8c" />
                                    <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
                                    <Legend />
                                    <Bar dataKey="Activities" stackId="a" fill="#1890FF" />
                                    <Bar dataKey="Accommodation" stackId="a" fill="#00EB5B" />
                                    <Bar dataKey="Transport" stackId="a" fill="#FAAD14" />
                                    <Bar dataKey="Food" stackId="a" fill="#FF4D4F" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Card title="Expense Details" bordered={false} style={{ borderRadius: 12 }}>
                <Table columns={columns} dataSource={dataSource} pagination={false} />
            </Card>
        </Content>
    );
}
