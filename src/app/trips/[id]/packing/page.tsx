"use client";

import { Layout, Typography, Card, Checkbox, Button, Input, List, Space, Progress } from "antd";
import { PlusOutlined, DeleteOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

const { Content } = Layout;
const { Title, Text } = Typography;

export default function PackingListPage() {
    const params = useParams();
    const [items, setItems] = useState([
        { id: 1, text: "Passport & ID", checked: false, category: "Essentials" },
        { id: 2, text: "Phone Charger", checked: false, category: "Electronics" },
        { id: 3, text: "Toothbrush", checked: false, category: "Toiletries" },
        { id: 4, text: "Underwear (7 days)", checked: false, category: "Clothing" },
    ]);
    const [newItem, setNewItem] = useState("");

    const addItem = () => {
        if (!newItem.trim()) return;
        setItems([...items, { id: Date.now(), text: newItem, checked: false, category: "General" }]);
        setNewItem("");
    };

    const toggleItem = (id: number) => {
        setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
    };

    const deleteItem = (id: number) => {
        setItems(items.filter(item => item.id !== id));
    };

    const progress = Math.round((items.filter(i => i.checked).length / items.length) * 100) || 0;

    return (
        <Content style={{ padding: "48px 24px", maxWidth: 800, margin: "0 auto" }}>
            <Link href={`/trips/${params.id}`}>
                <Button type="text" icon={<ArrowLeftOutlined />} style={{ marginBottom: 24 }}>Back to Trip</Button>
            </Link>

            <div style={{ marginBottom: 32 }}>
                <Title level={2} style={{ margin: 0, color: "#002B11" }}>Packing List</Title>
                <Text type="secondary">Stay organized and pack smart.</Text>
            </div>

            <Card bordered={false} style={{ borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.05)", marginBottom: 24 }}>
                <div style={{ marginBottom: 24 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                        <Text strong>Progress</Text>
                        <Text>{progress}% Packed</Text>
                    </div>
                    <Progress percent={progress} strokeColor="#00EB5B" showInfo={false} />
                </div>

                <Space.Compact style={{ width: "100%", marginBottom: 24 }}>
                    <Input
                        placeholder="Add new item..."
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        onPressEnter={addItem}
                    />
                    <Button type="primary" icon={<PlusOutlined />} onClick={addItem}>Add</Button>
                </Space.Compact>

                <List
                    dataSource={items}
                    renderItem={(item) => (
                        <List.Item
                            actions={[
                                <Button key="delete" type="text" danger icon={<DeleteOutlined />} onClick={() => deleteItem(item.id)} />
                            ]}
                        >
                            <Checkbox checked={item.checked} onChange={() => toggleItem(item.id)}>
                                <Text delete={item.checked} style={{ fontSize: 16, marginLeft: 8 }}>{item.text}</Text>
                            </Checkbox>
                        </List.Item>
                    )}
                />
            </Card>
        </Content>
    );
}
