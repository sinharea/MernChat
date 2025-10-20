import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();
async function main() {
    console.log("Seeding test user and chat...");
    // 1. Find the main user
    const mainUser = await prisma.user.findUnique({
        where: { username: 'rea.sinha23b' }
    });
    if (!mainUser) {
        console.log("Could not find main user 'rea.sinha23b'. Please log in first.");
        return;
    }
    // 2. Create a dummy user
    const hashedPassword = await bcrypt.hash('password123', 10);
    const testUser = await prisma.user.upsert({
        where: { username: 'testfriend' },
        update: {},
        create: {
            username: 'testfriend',
            name: 'Test Friend',
            email: 'testfriend@example.com',
            hashedPassword: hashedPassword,
            emailVerified: true
        }
    });
    console.log(`Created test user: ${testUser.username}`);
    // 3. Create a Friendship
    const existingFriendship = await prisma.friends.findFirst({
        where: {
            OR: [
                { user1Id: mainUser.id, user2Id: testUser.id },
                { user1Id: testUser.id, user2Id: mainUser.id }
            ]
        }
    });
    if (!existingFriendship) {
        await prisma.friends.create({
            data: {
                user1Id: mainUser.id,
                user2Id: testUser.id
            }
        });
        console.log("Created friendship!");
    }
    // 4. Create a Chat
    let chat = await prisma.chat.findFirst({
        where: {
            isGroupChat: false,
            ChatMembers: {
                every: {
                    userId: { in: [mainUser.id, testUser.id] }
                }
            }
        }
    });
    if (!chat) {
        chat = await prisma.chat.create({
            data: {
                isGroupChat: false,
                ChatMembers: {
                    create: [
                        { userId: mainUser.id },
                        { userId: testUser.id }
                    ]
                }
            }
        });
        console.log("Created a new chat!");
    }
    // 5. Send a test message
    const message = await prisma.message.create({
        data: {
            textMessageContent: "Hello! This is a test message to verify the chat works.",
            isTextMessage: true,
            senderId: testUser.id,
            chatId: chat.id
        }
    });
    // Update latest message in chat
    await prisma.chat.update({
        where: { id: chat.id },
        data: { latestMessageId: message.id }
    });
    console.log("Sent test message! Check your browser.");
}
main()
    .catch(e => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
