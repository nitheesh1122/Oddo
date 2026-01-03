"use client";

import { Layout, Row, Col, Typography, Space, Input, Button } from "antd";
import {
    GlobalOutlined,
    TwitterOutlined,
    InstagramOutlined,
    FacebookOutlined,
    LinkedinOutlined,
    SendOutlined
} from "@ant-design/icons";
import Link from "next/link";

const { Footer: AntFooter } = Layout;
const { Title, Text, Paragraph } = Typography;

export default function Footer() {
    return (
        <AntFooter style={{ background: "#002B11", color: "white", padding: "64px 24px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <Row gutter={[48, 48]}>
                    {/* Brand Section */}
                    <Col xs={24} md={8}>
                        <Space align="center" style={{ marginBottom: 16 }}>
                            <GlobalOutlined style={{ fontSize: 24, color: "#00EB5B" }} />
                            <Title level={3} style={{ color: "white", margin: 0, fontFamily: "var(--font-playfair)" }}>
                                GlobeTrotter
                            </Title>
                        </Space>
                        <Paragraph style={{ color: "rgba(255,255,255,0.65)", fontSize: 16, lineHeight: 1.8 }}>
                            Your premium travel companion. Discover, plan, and share your journeys with the world's most intuitive travel platform.
                        </Paragraph>
                        <Space size="middle">
                            <Button type="text" icon={<TwitterOutlined />} style={{ color: "white" }} />
                            <Button type="text" icon={<InstagramOutlined />} style={{ color: "white" }} />
                            <Button type="text" icon={<FacebookOutlined />} style={{ color: "white" }} />
                            <Button type="text" icon={<LinkedinOutlined />} style={{ color: "white" }} />
                        </Space>
                    </Col>

                    {/* Quick Links */}
                    <Col xs={24} sm={12} md={5}>
                        <Title level={5} style={{ color: "white", marginBottom: 24 }}>Company</Title>
                        <Space direction="vertical" size="middle">
                            <Link href="/about" style={{ color: "rgba(255,255,255,0.65)" }}>About Us</Link>
                            <Link href="/careers" style={{ color: "rgba(255,255,255,0.65)" }}>Careers</Link>
                            <Link href="/press" style={{ color: "rgba(255,255,255,0.65)" }}>Press</Link>
                            <Link href="/contact" style={{ color: "rgba(255,255,255,0.65)" }}>Contact</Link>
                        </Space>
                    </Col>

                    <Col xs={24} sm={12} md={5}>
                        <Title level={5} style={{ color: "white", marginBottom: 24 }}>Legal</Title>
                        <Space direction="vertical" size="middle">
                            <Link href="/privacy" style={{ color: "rgba(255,255,255,0.65)" }}>Privacy Policy</Link>
                            <Link href="/terms" style={{ color: "rgba(255,255,255,0.65)" }}>Terms of Service</Link>
                            <Link href="/cookies" style={{ color: "rgba(255,255,255,0.65)" }}>Cookie Policy</Link>
                        </Space>
                    </Col>

                    {/* Newsletter */}
                    <Col xs={24} md={6}>
                        <Title level={5} style={{ color: "white", marginBottom: 24 }}>Stay Updated</Title>
                        <Paragraph style={{ color: "rgba(255,255,255,0.65)" }}>
                            Subscribe to our newsletter for travel tips and exclusive offers.
                        </Paragraph>
                        <Space.Compact style={{ width: '100%' }}>
                            <Input placeholder="Enter your email" style={{ borderRadius: "8px 0 0 8px" }} />
                            <Button type="primary" icon={<SendOutlined />} style={{ borderRadius: "0 8px 8px 0" }} />
                        </Space.Compact>
                    </Col>
                </Row>

                <div style={{ marginTop: 64, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.1)", textAlign: "center" }}>
                    <Text style={{ color: "rgba(255,255,255,0.45)" }}>
                        © {new Date().getFullYear()} GlobeTrotter Inc. All rights reserved.
                    </Text>
                </div>
            </div>
        </AntFooter>
    );
}
