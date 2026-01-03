"use client";

import React, { useState } from 'react';
import { Layout, Menu, Button, Avatar, Dropdown, Space, Typography } from 'antd';
import {
    DashboardOutlined,
    UserOutlined,
    SettingOutlined,
    LogoutOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    GlobalOutlined
} from '@ant-design/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from "next-auth/react";

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();
    const { data: session, status } = useSession();

    // Protect Admin Routes
    React.useEffect(() => {
        if (status === "loading") return;
        // @ts-ignore
        if (!session || session?.user?.role !== "ADMIN") {
            window.location.href = "/dashboard";
        }
    }, [session, status]);

    if (status === "loading" || !session) {
        return <div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>Loading...</div>;
    }

    const menuItems = [
        {
            key: '/admin',
            icon: <DashboardOutlined />,
            label: <Link href="/admin">Dashboard</Link>,
        },
    ];

    const userMenu = {
        items: [
            {
                key: 'logout',
                label: 'Sign Out',
                icon: <LogoutOutlined />,
                onClick: () => signOut({ callbackUrl: '/login' }),
            },
        ],
    };

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider trigger={null} collapsible collapsed={collapsed} theme="light" width={260} style={{ borderRight: "1px solid #f0f0f0" }}>
                <div style={{ height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: "1px solid #f0f0f0" }}>
                    <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{
                            width: 32, height: 32, background: "linear-gradient(135deg, #047857 0%, #10B981 100%)",
                            borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center"
                        }}>
                            <GlobalOutlined style={{ fontSize: 18, color: "white" }} />
                        </div>
                        {!collapsed && (
                            <span style={{ fontSize: 18, fontWeight: "bold", color: "#047857", fontFamily: "var(--font-playfair)" }}>
                                GlobeTrotter
                            </span>
                        )}
                    </Link>
                </div>
                <Menu
                    theme="light"
                    mode="inline"
                    selectedKeys={[pathname]}
                    items={menuItems}
                    style={{ borderRight: 0, padding: "16px 8px" }}
                />
            </Sider>
            <Layout>
                <Header className="glass-header" style={{ padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 72 }}>
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{ fontSize: '16px', width: 48, height: 48 }}
                    />
                    <Space>
                        <Dropdown menu={userMenu} placement="bottomRight">
                            <Space style={{ cursor: 'pointer', padding: "4px 8px", borderRadius: 20, background: "rgba(255,255,255,0.5)", border: "1px solid rgba(0,0,0,0.05)" }}>
                                <Avatar src={session?.user?.image} icon={<UserOutlined />} style={{ backgroundColor: '#047857' }} />
                                <span style={{ color: '#374151', fontWeight: 500 }}>{session?.user?.name || 'Admin'}</span>
                            </Space>
                        </Dropdown>
                    </Space>
                </Header>
                <Content
                    style={{
                        margin: '24px',
                        padding: 24,
                        minHeight: 280,
                        background: 'rgba(255,255,255,0.6)',
                        borderRadius: 16,
                        backdropFilter: "blur(10px)"
                    }}
                >
                    {children}
                </Content>
            </Layout>
        </Layout>
    );
}
