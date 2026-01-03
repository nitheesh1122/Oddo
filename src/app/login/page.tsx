"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Form, Input, Button, Typography, message, Tabs, Row, Col, theme } from "antd";
import { UserOutlined, LockOutlined, MailOutlined, GoogleOutlined, GithubOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const { Title, Text, Paragraph } = Typography;

export default function LoginPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const { token } = theme.useToken();

    const onFinishLogin = async (values: any) => {
        setLoading(true);
        try {
            const res = await signIn("credentials", {
                redirect: false,
                email: values.email,
                password: values.password,
            });

            if (res?.error) {
                message.error("Invalid email or password");
            } else {
                message.success("Welcome back!");
                // Check session to determine redirect
                const session = await fetch("/api/auth/session").then(res => res.json());
                if (session?.user?.role === "ADMIN") {
                    router.push("/admin");
                } else {
                    router.push("/dashboard");
                }
                router.refresh();
            }
        } catch (error) {
            message.error("An error occurred during login");
        } finally {
            setLoading(false);
        }
    };

    const onFinishSignup = async (values: any) => {
        setLoading(true);
        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: values.name,
                    email: values.email,
                    password: values.password,
                }),
            });

            if (res.ok) {
                message.success("Account created! Logging you in...");
                await signIn("credentials", {
                    redirect: false,
                    email: values.email,
                    password: values.password,
                });
                router.push("/dashboard");
                router.refresh();
            } else {
                const data = await res.json();
                message.error(data.message || "Signup failed");
            }
        } catch (error) {
            message.error("An error occurred during signup");
        } finally {
            setLoading(false);
        }
    };

    const items = [
        {
            key: "login",
            label: "Sign In",
            children: (
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                >
                    <Form
                        name="login"
                        initialValues={{ remember: true }}
                        onFinish={onFinishLogin}
                        layout="vertical"
                        size="large"
                    >
                        <Form.Item
                            name="email"
                            rules={[{ required: true, message: "Please input your Email!" }]}
                        >
                            <Input prefix={<MailOutlined className="text-gray-400" />} placeholder="Email Address" style={{ borderRadius: 8 }} />
                        </Form.Item>
                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: "Please input your Password!" }]}
                        >
                            <Input.Password prefix={<LockOutlined className="text-gray-400" />} placeholder="Password" style={{ borderRadius: 8 }} />
                        </Form.Item>
                        <Form.Item>
                            <Button type="primary" htmlType="submit" block loading={loading} style={{ height: 48, fontSize: 16, fontWeight: 600 }}>
                                Sign In
                            </Button>
                        </Form.Item>
                    </Form>
                </motion.div>
            ),
        },
        {
            key: "signup",
            label: "Sign Up",
            children: (
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <Form
                        name="signup"
                        onFinish={onFinishSignup}
                        layout="vertical"
                        size="large"
                    >
                        <Form.Item
                            name="name"
                            rules={[{ required: true, message: "Please input your Name!" }]}
                        >
                            <Input prefix={<UserOutlined className="text-gray-400" />} placeholder="Full Name" style={{ borderRadius: 8 }} />
                        </Form.Item>
                        <Form.Item
                            name="email"
                            rules={[
                                { required: true, message: "Please input your Email!" },
                                { type: "email", message: "Please enter a valid email!" },
                            ]}
                        >
                            <Input prefix={<MailOutlined className="text-gray-400" />} placeholder="Email Address" style={{ borderRadius: 8 }} />
                        </Form.Item>
                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: "Please input your Password!" }]}
                        >
                            <Input.Password prefix={<LockOutlined className="text-gray-400" />} placeholder="Password" style={{ borderRadius: 8 }} />
                        </Form.Item>
                        <Form.Item>
                            <Button type="primary" htmlType="submit" block loading={loading} style={{ height: 48, fontSize: 16, fontWeight: 600 }}>
                                Create Account
                            </Button>
                        </Form.Item>
                    </Form>
                </motion.div>
            ),
        },
    ];

    return (
        <Row style={{ minHeight: "100vh", background: "#f0f2f5" }}>
            {/* Left Side - Form */}
            <Col xs={24} md={12} lg={10} xl={8} style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px", background: "white", position: "relative" }}>


                <div style={{ maxWidth: 400, width: "100%", margin: "0 auto" }}>
                    <div style={{ marginBottom: 40, textAlign: "center" }}>
                        <Title level={2} style={{ fontFamily: "var(--font-playfair)", marginBottom: 8, color: token.colorPrimary }}>
                            Welcome to GlobeTrotter
                        </Title>
                        <Text type="secondary" style={{ fontSize: 16 }}>
                            Your journey begins here.
                        </Text>
                    </div>

                    <Tabs
                        defaultActiveKey="login"
                        items={items}
                        centered
                        size="large"
                        tabBarStyle={{ marginBottom: 32 }}
                    />

                    <div style={{ marginTop: 32, textAlign: "center" }}>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                            By continuing, you agree to our Terms of Service and Privacy Policy.
                        </Text>
                    </div>
                </div>
            </Col>

            {/* Right Side - Visual */}
            <Col xs={0} md={12} lg={14} xl={16} style={{ position: "relative", overflow: "hidden" }}>
                <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }} />
                <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "linear-gradient(to right, rgba(0,0,0,0.4), rgba(0,0,0,0.1))",
                }} />

                <div style={{ position: "absolute", bottom: 80, left: 80, color: "white", maxWidth: 600 }}>
                    <Title style={{ color: "white", fontSize: "3.5rem", fontFamily: "var(--font-playfair)", marginBottom: 24 }}>
                        "To travel is to live."
                    </Title>
                    <Paragraph style={{ color: "rgba(255,255,255,0.9)", fontSize: "1.25rem" }}>
                        Join thousands of travelers planning their next great adventure. Discover hidden gems, create detailed itineraries, and share your memories.
                    </Paragraph>
                </div>
            </Col>
        </Row>
    );
}
