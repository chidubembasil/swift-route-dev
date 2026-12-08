import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs"

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const admins = [
    {
        name: "Okoro Chidubem Basil",
        email: process.env.SEED_ADMIN_EMAIL ?? "basilokoro51@gmail.com",
        password: process.env.SEED_ADMIN_PASSWORD ?? "12345678",
    },
    {
        name: "Eterigho Emmanuel Ogheneruona",
        email: process.env.SEED_ADMIN2_EMAIL ?? "eeterigho18@gmail.com",
        password: process.env.SEED_ADMIN2_PASSWORD ?? "Ruona_18",
    },
    // {
    //     name: "Third Admin",
    //     email: process.env.SEED_ADMIN3_EMAIL ?? "thirdadmin@gmail.com",
    //     password: process.env.SEED_ADMIN3_PASSWORD ?? "password3",
    // },
];

async function main() {
    for (const { name, email, password } of admins) {
        const existing = await prisma.admin.findUnique({ where: { email } });

        if (existing) {
            console.log(`Skipped (already exists): ${email}`);
            continue;
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const admin = await prisma.admin.create({
            data: {
                name,
                email,
                passwordHash,
            },
        });

        console.log(`Seeded admin: ${admin.email} (id: ${admin.id})`);
    }
}

main()
.catch((e) => {
    console.error(e);
    process.exit(1);
})
.finally(async () => {
    await prisma.$disconnect();
});