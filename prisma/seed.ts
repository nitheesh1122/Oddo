import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { countries } from './seed-data';

const prisma = new PrismaClient();

async function main() {
    console.log('Start seeding ...');

    // Create User
    const hashedPassword = await bcrypt.hash('password123', 10);
    const user = await prisma.user.upsert({
        where: { email: 'demo@example.com' },
        update: {},
        create: {
            email: 'demo@example.com',
            name: 'Demo User',
            password_hash: hashedPassword,
        },
    });

    console.log(`Created user: ${user.name}`);

    // Create Admin User
    const adminUser = await prisma.user.upsert({
        where: { email: 'admin@globetrotter.com' },
        update: { role: 'ADMIN' },
        create: {
            email: 'admin@globetrotter.com',
            name: 'Admin User',
            password_hash: hashedPassword,
            role: 'ADMIN',
            image: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff'
        },
    });
    console.log(`Created admin: ${adminUser.email}`);

    // Create Cities from large dataset
    for (const country of countries) {
        for (const cityName of country.cities) {
            const city = await prisma.city.upsert({
                where: { name_country: { name: cityName, country: country.name } },
                update: {},
                create: {
                    name: cityName,
                    country: country.name,
                    description: `A beautiful city in ${country.name}.`,
                    cost_index: Math.floor(Math.random() * 5) + 1,
                    popularity: Math.floor(Math.random() * 100) + 1,
                    image_url: `https://source.unsplash.com/800x600/?${cityName},city`,
                },
            });
            console.log(`Created city: ${city.name}, ${city.country}`);
        }
    }

    console.log('Seeding finished.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
