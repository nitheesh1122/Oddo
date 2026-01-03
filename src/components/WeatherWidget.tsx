"use client";

import { Card, Typography, Row, Col, Spin } from "antd";
import { CloudOutlined, ThunderboltOutlined, SunOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";

const { Title, Text } = Typography;

export default function WeatherWidget({ city }: { city: string }) {
    const [loading, setLoading] = useState(true);
    const [weather, setWeather] = useState<any>(null);

    useEffect(() => {
        // Mock weather data fetch
        const fetchWeather = async () => {
            await new Promise(resolve => setTimeout(resolve, 1000));
            setWeather({
                temp: Math.floor(Math.random() * (30 - 15) + 15),
                condition: ["Sunny", "Cloudy", "Rainy"][Math.floor(Math.random() * 3)],
                humidity: Math.floor(Math.random() * (80 - 40) + 40),
                wind: Math.floor(Math.random() * (20 - 5) + 5),
            });
            setLoading(false);
        };

        fetchWeather();
    }, [city]);

    const getIcon = (condition: string) => {
        switch (condition) {
            case "Sunny": return <SunOutlined style={{ fontSize: 48, color: "#FAAD14" }} />;
            case "Rainy": return <ThunderboltOutlined style={{ fontSize: 48, color: "#1890FF" }} />;
            default: return <CloudOutlined style={{ fontSize: 48, color: "#8c8c8c" }} />;
        }
    };

    if (loading) return <Card style={{ borderRadius: 12, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}><Spin /></Card>;

    return (
        <Card
            bordered={false}
            style={{
                borderRadius: 12,
                background: "linear-gradient(135deg, #e6f7ff 0%, #ffffff 100%)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
            }}
        >
            <Row align="middle" justify="space-between">
                <Col>
                    <Title level={4} style={{ margin: 0 }}>{city}</Title>
                    <Text type="secondary">{weather.condition}</Text>
                    <Title level={2} style={{ margin: "8px 0" }}>{weather.temp}°C</Title>
                </Col>
                <Col>
                    {getIcon(weather.condition)}
                </Col>
            </Row>
            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={12}>
                    <Text type="secondary" style={{ fontSize: 12 }}>Humidity</Text>
                    <div style={{ fontWeight: "bold" }}>{weather.humidity}%</div>
                </Col>
                <Col span={12}>
                    <Text type="secondary" style={{ fontSize: 12 }}>Wind</Text>
                    <div style={{ fontWeight: "bold" }}>{weather.wind} km/h</div>
                </Col>
            </Row>
        </Card>
    );
}
