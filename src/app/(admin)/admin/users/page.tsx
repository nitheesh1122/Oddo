import prisma from "@/lib/prisma";
import UserList from "@/components/UserList";

async function getUsers() {
    return await prisma.user.findMany({
        orderBy: { created_at: 'desc' },
    });
}

export default async function UsersPage() {
    const users = await getUsers();

    return <UserList users={users} />;
}
