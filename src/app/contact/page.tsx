"use client";

import { Typography, Row, Col, Form, Input, Button, Card, message } from "antd";
import { MailOutlined, PhoneOutlined, EnvironmentOutlined, SendOutlined } from "@ant-design/icons";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

export default function ContactPage() {
    const onFinish = (values: any) => {
        console.log('Success:', values);
        message.success('Message sent! We will get back to you soon.');
    };

    return (
        <div style={{ minHeight: "100vh", background: "#F9FAFB" }}>
            {/* Header */}
            <div style={{
                background: "#002B11",
                color: "white",
                padding: "100px 24px 60px",
                textAlign: "center"
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Title style={{ color: "white", fontSize: "3rem", fontFamily: "var(--font-playfair)", marginBottom: 16 }}>
                        Get in Touch
                    </Title>
                    <Paragraph style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem" }}>
                        Have questions? We'd love to hear from you.
                    </Paragraph>
                </motion.div>
            </div>

            <div style={{ maxWidth: 1000, margin: "-40px auto 80px", padding: "0 24px", position: "relative", zIndex: 10 }}>
                <Row gutter={[32, 32]}>
                    {/* Contact Info */}
                    <Col xs={24} md={10}>
                        <Card style={{ height: "100%", borderRadius: 16, background: "#047857", color: "white", border: "none" }} bodyStyle={{ padding: 40 }}>
                            <Title level={3} style={{ color: "white", marginBottom: 32 }}>Contact Information</Title>

                            <div style={{ display: "flex", gap: 16, marginBottom: 32 }}>
                                <MailOutlined style={{ fontSize: 24, marginTop: 4 }} />
                                <div>
                                    <Text strong style={{ color: "white", display: "block", fontSize: 16 }}>Email</Text>
                                    <Text style={{ color: "rgba(255,255,255,0.8)" }}>support@globetrotter.com</Text>
                                </div>
                            </div>

                            <div style={{ display: "flex", gap: 16, marginBottom: 32 }}>
                                <PhoneOutlined style={{ fontSize: 24, marginTop: 4 }} />
                                <div>
                                    <Text strong style={{ color: "white", display: "block", fontSize: 16 }}>Phone</Text>
                                    <Text style={{ color: "rgba(255,255,255,0.8)" }}>+1 (555) 123-4567</Text>
                                </div>
                            </div>

                            <div style={{ display: "flex", gap: 16 }}>
                                <EnvironmentOutlined style={{ fontSize: 24, marginTop: 4 }} />
                                <div>
                                    <Text strong style={{ color: "white", display: "block", fontSize: 16 }}>Office</Text>
                                    <Text style={{ color: "rgba(255,255,255,0.8)" }}>
                                        123 Adventure Lane<br />
                                        San Francisco, CA 94105
                                    </Text>
                                </div>
                            </div>
                        </Card>
                    </Col>

                    {/* Contact Form */}
                    <Col xs={24} md={14}>
                        <Card style={{ borderRadius: 16, boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }} bodyStyle={{ padding: 40 }}>
                            <Form layout="vertical" onFinish={onFinish} size="large">
                                <Row gutter={16}>
                                    <Col span={12}>
                                        <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
                                            <Input placeholder="John" style={{ borderRadius: 8 }} />
                                        </Form.Item>
                                    </Col>
                                    <Col span={12}>
                                        <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
                                            <Input placeholder="Doe" style={{ borderRadius: 8 }} />
                                        </Form.Item>
                                    </Col>
                                </Row>

                                <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                                    <Input placeholder="john@example.com" style={{ borderRadius: 8 }} />
                                </Form.Item>

                                <Form.Item name="message" label="Message" rules={[{ required: true }]}>
                                    <TextArea rows={4} placeholder="How can we help you?" style={{ borderRadius: 8 }} />
                                </Form.Item>

                                <Form.Item>
                                    <Button type="primary" htmlType="submit" block icon={<SendOutlined />} style={{ height: 48, borderRadius: 8 }}>
                                        Send Message
                                    </Button>
                                </Form.Item>
                            </Form>
                        </Card>
                    </Col>
                </Row>
            </div>

            <Footer />
        </div>
    );
}
