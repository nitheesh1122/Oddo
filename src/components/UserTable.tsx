"use client";

import { Table, Tag, Space, Button, Avatar } from 'antd';
import { UserOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';

export default function UserTable({ users }: { users: any[] }) {
    const columns = [
        {
            title: 'User',
            key: 'user',
            render: (text: any, record: any) => (
                <Space>
                    <Avatar src={record.image} icon={<UserOutlined />} />
                    <span>{record.name || 'Unknown'}</span>
                </Space>
            ),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Joined',
            dataIndex: 'created_at',
            key: 'created_at',
            render: (date: string) => new Date(date).toLocaleDateString(),
        },
        {
            title: 'Role',
            key: 'role',
            render: () => <Tag color="blue">User</Tag>, // Default role for now
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_: any, record: any) => (
                <Space size="middle">
                    <Button type="text" icon={<EditOutlined />} />
                    <Button type="text" danger icon={<DeleteOutlined />} />
                </Space>
            ),
        },
    ];

    return (
        <Table
            columns={columns}
            dataSource={users}
            rowKey="id"
            pagination={{ pageSize: 10 }}
            style={{ borderRadius: 8, overflow: 'hidden' }}
        />
    );
}
