"use client";

import { Typography, Row, Col, Card, Avatar, Space } from "antd";
import { TeamOutlined, HeartOutlined, RocketOutlined } from "@ant-design/icons";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const { Title, Paragraph, Text } = Typography;

export default function AboutPage() {
    return (
        <div style={{ minHeight: "100vh", background: "white" }}>
            {/* Hero */}
            <div style={{
                background: "#002B11",
                color: "white",
                padding: "120px 24px 80px",
                textAlign: "center"
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Title style={{ color: "white", fontSize: "3.5rem", fontFamily: "var(--font-playfair)", marginBottom: 24 }}>
                        About GlobeTrotter
                    </Title>
                    <Paragraph style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.25rem", maxWidth: 700, margin: "0 auto" }}>
                        We are on a mission to make travel planning as inspiring as the journey itself.
                    </Paragraph>
                </motion.div>
            </div>

            {/* Mission Section */}
            <div style={{ padding: "80px 24px", maxWidth: 1000, margin: "0 auto" }}>
                <Row gutter={[48, 48]} align="middle">
                    <Col xs={24} md={12}>
                        <img
                            src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80"
                            alt="Team working"
                            style={{ width: "100%", borderRadius: 16, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                        />
                    </Col>
                    <Col xs={24} md={12}>
                        <Title level={2} style={{ color: "#002B11", marginBottom: 24 }}>Our Story</Title>
                        <Paragraph style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563" }}>
                            Founded in 2024, GlobeTrotter was born from a simple frustration: travel planning was messy. Spreadsheets, emails, and dozens of open tabs took the joy out of discovery.
                        </Paragraph>
                        <Paragraph style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563" }}>
                            We built GlobeTrotter to bring everything into one beautiful, intuitive place. From collaborative itineraries to budget tracking, we provide the tools you need to explore the world with confidence.
                        </Paragraph>
                    </Col>
                </Row>
            </div>

            {/* Values */}
            <div style={{ background: "#F3F4F6", padding: "80px 24px" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <Title level={2} style={{ textAlign: "center", marginBottom: 64, color: "#002B11" }}>Our Core Values</Title>
                    <Row gutter={[32, 32]}>
                        {[
                            { icon: <RocketOutlined />, title: "Innovation", desc: "We constantly push the boundaries of what travel tech can do." },
                            { icon: <TeamOutlined />, title: "Community", desc: "We believe travel is better when shared with others." },
                            { icon: <HeartOutlined />, title: "Passion", desc: "We are travelers building for travelers." },
                        ].map((value, index) => (
                            <Col xs={24} md={8} key={index}>
                                <Card bordered={false} style={{ textAlign: "center", height: "100%", padding: 32, borderRadius: 16 }}>
                                    <div style={{ fontSize: 40, color: "#047857", marginBottom: 24 }}>{value.icon}</div>
                                    <Title level={4}>{value.title}</Title>
                                    <Paragraph type="secondary">{value.desc}</Paragraph>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>
            </div>

            <Footer />
        </div>
    );
}
