"use client";

import { Typography, Button, Card, Row, Col, Statistic, Space } from "antd";
import { RocketOutlined, GlobalOutlined, TeamOutlined, CompassOutlined } from "@ant-design/icons";
import Link from "next/link";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";

const { Title, Text, Paragraph } = Typography;

export default function LandingPage() {
    return (
        <div style={{ overflowX: "hidden" }}>
            {/* Hero Section */}
            <div style={{
                position: "relative",
                height: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                color: "white",
                overflow: "hidden"
            }}>
                {/* Background Image with Parallax Effect */}
                <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 10, ease: "linear" }}
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2021&q=80')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        zIndex: -2
                    }}
                />

                {/* Overlay */}
                <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "linear-gradient(to bottom, rgba(0,43,17,0.6), rgba(0,43,17,0.8))",
                    zIndex: -1
                }} />

                <div style={{ position: "relative", zIndex: 1, maxWidth: 900, padding: 24 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <Title style={{ color: "white", fontSize: "5rem", marginBottom: 24, fontFamily: "var(--font-playfair)", textShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>
                            GlobeTrotter
                        </Title>
                        <Paragraph style={{ color: "rgba(255,255,255,0.95)", fontSize: "1.5rem", marginBottom: 48, fontWeight: 300 }}>
                            Curate your journey. Discover the extraordinary. <br />
                            The world's most intuitive travel companion.
                        </Paragraph>
                        <Space size="large">
                            <Link href="/dashboard">
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button type="primary" size="large" icon={<CompassOutlined />} style={{ height: 64, padding: "0 48px", fontSize: 20, borderRadius: 32, border: "none", boxShadow: "0 8px 24px rgba(4, 120, 87, 0.4)" }}>
                                        Start Exploring
                                    </Button>
                                </motion.div>
                            </Link>
                            <Link href="/community">
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button ghost size="large" style={{ height: 64, padding: "0 48px", fontSize: 20, color: "white", borderColor: "white", borderRadius: 32, borderWidth: 2 }}>
                                        Join Community
                                    </Button>
                                </motion.div>
                            </Link>
                        </Space>
                    </motion.div>
                </div>
            </div>

            {/* Features Section */}
            <div style={{ padding: "100px 24px", background: "#F3F4F6" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{ textAlign: "center", marginBottom: 80 }}
                    >
                        <Text strong style={{ color: "#047857", letterSpacing: 2, textTransform: "uppercase" }}>Why GlobeTrotter</Text>
                        <Title level={2} style={{ marginTop: 16, fontSize: "2.5rem" }}>Travel Smarter, Not Harder</Title>
                    </motion.div>

                    <Row gutter={[32, 32]}>
                        {[
                            { icon: <GlobalOutlined />, title: "Smart Itineraries", desc: "Drag-and-drop builder with intelligent routing." },
                            { icon: <TeamOutlined />, title: "Collaborative Planning", desc: "Invite friends and plan together in real-time." },
                            { icon: <RocketOutlined />, title: "Premium Discovery", desc: "Curated recommendations for every destination." },
                        ].map((feature, index) => (
                            <Col xs={24} md={8} key={index}>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                >
                                    <Card
                                        className="glass-panel"
                                        bordered={false}
                                        style={{ height: "100%", textAlign: "center", padding: 32 }}
                                        hoverable
                                    >
                                        <div style={{ fontSize: 48, color: "#047857", marginBottom: 24 }}>{feature.icon}</div>
                                        <Title level={4} style={{ marginBottom: 16 }}>{feature.title}</Title>
                                        <Paragraph type="secondary">{feature.desc}</Paragraph>
                                    </Card>
                                </motion.div>
                            </Col>
                        ))}
                    </Row>
                </div>
            </div>

            {/* Stats Section */}
            <div style={{ padding: "80px 24px", background: "white" }}>
                <Row justify="center" gutter={[64, 32]}>
                    <Col>
                        <Statistic title="Active Users" value={12000} prefix={<TeamOutlined />} valueStyle={{ color: "#047857" }} />
                    </Col>
                    <Col>
                        <Statistic title="Trips Planned" value={45000} prefix={<GlobalOutlined />} valueStyle={{ color: "#F59E0B" }} />
                    </Col>
                </Row>
            </div>

            <Footer />
        </div>
    );
}
