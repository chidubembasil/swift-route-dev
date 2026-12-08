import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs"

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Admin emails and passwords come only from the environment (never write them in this file: the repo is public).
// SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD, SEED_ADMIN2_EMAIL / SEED_ADMIN2_PASSWORD
const admins = [
    { name: process.env.SEED_ADMIN_NAME ?? "Okoro Chidubem Basil", email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD },
    { name: process.env.SEED_ADMIN2_NAME ?? "Eterigho Emmanuel Ogheneruona", email: process.env.SEED_ADMIN2_EMAIL, password: process.env.SEED_ADMIN2_PASSWORD },
].filter((a): a is { name: string; email: string; password: string } => {
    if (!a.email || !a.password) { console.log(`Skipped ${a.name}: set its email and password in the environment`); return false; }
    if (a.password.length < 12) { console.log(`Skipped ${a.email}: use a password of 12 characters or more`); return false; }
    return true;
});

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