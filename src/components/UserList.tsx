"use client";

import { Typography } from "antd";
import UserTable from "./UserTable";

const { Title } = Typography;

export default function UserList({ users }: { users: any[] }) {
    return (
        <div>
            <Title level={2} style={{ marginBottom: 32, color: "#002B11" }}>User Management</Title>
            <UserTable users={users} />
        </div>
    );
}
