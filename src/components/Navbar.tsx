"use client";

import { Layout, Menu, Button, Avatar, Dropdown, Space, Typography } from "antd";
import { UserOutlined, LogoutOutlined, LoginOutlined, GlobalOutlined, DashboardOutlined } from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import type { MenuProps } from "antd";

const { Header } = Layout;
const { Text } = Typography;

export default function Navbar() {
    const pathname = usePathname();
    const { data: session } = useSession();

    if (pathname === "/login") return null;

    const menuItems: MenuProps["items"] = [
        {
            key: "dashboard",
            label: <Link href="/dashboard">Dashboard</Link>,
        },
        {
            key: "trips",
            label: <Link href="/trips">My Trips</Link>,
        },
        {
            key: "create",
            label: <Link href="/trips/create">Plan Trip</Link>,
        },
        {
            key: "community",
            label: <Link href="/community">Community</Link>,
        },
    ];

    const userMenu: MenuProps["items"] = [
        {
            key: "profile",
            label: <Link href="/profile">My Profile</Link>,
            icon: <UserOutlined />,
        },
        {
            key: "admin",
            label: <Link href="/admin">Admin Panel</Link>,
            icon: <DashboardOutlined />,
        },
        {
            type: "divider",
        },
        {
            key: "logout",
            label: "Sign Out",
            icon: <LogoutOutlined />,
            danger: true,
            onClick: () => signOut({ callbackUrl: "/" }),
        },
    ];

    return (
        <Header
            className="glass-header"
            style={{
                position: "sticky",
                top: 0,
                zIndex: 1000,
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 24px",
                height: 72,
            }}
        >
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                    width: 40, height: 40, background: "linear-gradient(135deg, #047857 0%, #10B981 100%)",
                    borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 4px 12px rgba(4, 120, 87, 0.3)"
                }}>
                    <GlobalOutlined style={{ fontSize: 24, color: "white" }} />
                </div>
                <Text strong style={{ fontSize: 20, color: "#047857", fontFamily: "var(--font-playfair)" }}>
                    GlobeTrotter
                </Text>
            </Link>

            <Menu
                mode="horizontal"
                selectedKeys={[pathname.split("/")[1] || "dashboard"]}
                items={menuItems}
                style={{
                    flex: 1,
                    minWidth: 0,
                    justifyContent: "center",
                    borderBottom: "none",
                    background: "transparent",
                    fontSize: 16,
                }}
            />

            <Space>
                {session ? (
                    <Dropdown menu={{ items: userMenu }} placement="bottomRight" arrow>
                        <Space style={{ cursor: "pointer", padding: "4px 8px", borderRadius: 20, background: "rgba(255,255,255,0.5)", border: "1px solid rgba(0,0,0,0.05)" }}>
                            <Avatar src={session.user?.image} icon={<UserOutlined />} style={{ backgroundColor: "#047857" }} />
                            <Text strong style={{ color: "#374151" }}>{session.user?.name}</Text>
                        </Space>
                    </Dropdown>
                ) : (
                    <Link href="/login">
                        <Button type="primary" icon={<LoginOutlined />} size="large">
                            Sign In
                        </Button>
                    </Link>
                )}
            </Space>
        </Header>
    );
}
