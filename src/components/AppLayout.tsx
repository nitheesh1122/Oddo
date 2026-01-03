"use client";

import React, { useState } from 'react';
import { Layout, Menu, Button, Avatar, Dropdown, Typography } from 'antd';
import type { MenuProps } from 'antd';
import {
    DashboardOutlined,
    GlobalOutlined,
    RocketOutlined,
    TeamOutlined,
    UserOutlined,
    LogoutOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    CompassOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from "next-auth/react";
import { motion } from "framer-motion";

const { Sider, Content } = Layout;
const { Text } = Typography;

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();
    const { data: session } = useSession();

    // Public pages should not have the sidebar layout
    const publicRoutes = ["/", "/login", "/about", "/contact", "/privacy"];
    if (publicRoutes.includes(pathname)) {
        return <>{children}</>;
    }

    const menuItems: MenuProps['items'] = [
        {
            key: '/dashboard',
            icon: <DashboardOutlined />,
            label: <Link href="/dashboard">Dashboard</Link>,
        },
        {
            key: '/trips',
            icon: <RocketOutlined />,
            label: <Link href="/trips">My Trips</Link>,
        },
        {
            key: '/trips/create',
            icon: <CompassOutlined />,
            label: <Link href="/trips/create">Plan Trip</Link>,
        },
        {
            key: '/community',
            icon: <TeamOutlined />,
            label: <Link href="/community">Community</Link>,
        },
    ];

    const userMenu: MenuProps = {
        items: [
            {
                key: 'profile',
                label: <Link href="/profile">My Profile</Link>,
                icon: <UserOutlined />,
            },
            // @ts-ignore
            ...(session?.user?.role === 'ADMIN' ? [{
                key: 'admin',
                label: <Link href="/admin">Admin Panel</Link>,
                icon: <GlobalOutlined />,
            }] : []),
            {
                type: 'divider',
            },
            {
                key: 'logout',
                label: 'Sign Out',
                icon: <LogoutOutlined />,
                danger: true,
                onClick: () => signOut({ callbackUrl: '/' }),
            },
        ],
    };

    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                theme="light"
                width={260}
                style={{
                    overflow: 'auto',
                    height: '100vh',
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    borderRight: "1px solid rgba(0,0,0,0.06)",
                    background: "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(20px)",
                    zIndex: 1000,
                    boxShadow: "4px 0 24px rgba(0,0,0,0.02)"
                }}
            >
                {/* Logo Section */}
                <div style={{
                    height: 80,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: collapsed ? 'center' : 'space-between',
                    padding: collapsed ? '0' : '0 24px',
                    borderBottom: "1px solid rgba(0,0,0,0.06)"
                }}>
                    <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{
                            width: 40, height: 40,
                            background: "linear-gradient(135deg, #047857 0%, #10B981 100%)",
                            borderRadius: 12,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            boxShadow: "0 4px 12px rgba(4, 120, 87, 0.2)",
                            flexShrink: 0
                        }}>
                            <GlobalOutlined style={{ fontSize: 22, color: "white" }} />
                        </div>
                        {!collapsed && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Text strong style={{ fontSize: 20, color: "#047857", fontFamily: "var(--font-playfair)" }}>
                                    GlobeTrotter
                                </Text>
                            </motion.div>
                        )}
                    </Link>
                    {!collapsed && (
                        <Button
                            type="text"
                            icon={<MenuFoldOutlined />}
                            onClick={() => setCollapsed(true)}
                            style={{ color: "#9CA3AF" }}
                        />
                    )}
                </div>

                {/* Navigation Menu */}
                <Menu
                    mode="inline"
                    selectedKeys={[pathname]}
                    items={menuItems}
                    style={{
                        borderRight: 0,
                        padding: "16px 8px",
                        background: "transparent"
                    }}
                />

                {/* Bottom Actions */}
                <div style={{
                    position: "absolute",
                    bottom: 0,
                    width: "100%",
                    padding: collapsed ? "16px 8px" : "16px",
                    borderTop: "1px solid rgba(0,0,0,0.06)",
                    background: "rgba(255,255,255,0.5)"
                }}>
                    {collapsed ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
                            <Button
                                type="text"
                                icon={<MenuUnfoldOutlined />}
                                onClick={() => setCollapsed(false)}
                                style={{ fontSize: 16 }}
                            />
                            {session ? (
                                <Dropdown menu={userMenu} placement="bottomLeft">
                                    <Avatar src={session.user?.image} icon={<UserOutlined />} style={{ backgroundColor: "#047857", cursor: "pointer" }} />
                                </Dropdown>
                            ) : (
                                <Link href="/login">
                                    <Button type="primary" shape="circle" icon={<UserOutlined />} />
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            {session ? (
                                <Dropdown menu={userMenu} placement="topCenter" arrow>
                                    <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer", padding: "8px", borderRadius: 8, transition: "all 0.2s" }} className="hover:bg-gray-100">
                                        <Avatar src={session.user?.image} icon={<UserOutlined />} size="large" style={{ backgroundColor: "#047857" }} />
                                        <div style={{ display: "flex", flexDirection: "column" }}>
                                            <Text strong style={{ color: "#374151" }}>{session.user?.name}</Text>
                                            <Text type="secondary" style={{ fontSize: 12 }}>Traveler</Text>
                                        </div>
                                    </div>
                                </Dropdown>
                            ) : (
                                <Link href="/login" style={{ width: "100%" }}>
                                    <Button type="primary" block icon={<UserOutlined />}>Sign In</Button>
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </Sider>
            <Layout style={{ marginLeft: collapsed ? 80 : 260, transition: "all 0.2s" }}>
                <Content style={{ minHeight: "100vh", width: "100%" }}>
                    {children}
                </Content>
            </Layout>
        </Layout>
    );
}
