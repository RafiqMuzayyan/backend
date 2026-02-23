const prisma = require('../lib/db');

const MAX_SESSIONS = process.env.MAX_SESSIONS_USER; // Maximum allowed active sessions per user

exports.sessionService = {

    // Memastikan jumlah sesi aktif tidak melebihi batas maksimum
    async enforceLimit(userId) {
        const activeSessions = await prisma.refreshToken.findMany({ //
            where: { 
                userId,
                revokedAt: null,
                expiresAt: { gt: new Date() } // not expired
            },
            orderBy: { createdAt: 'asc' } // oldest first
        });
        // Jika melebihi batas, cabut sesi tertua
        if (activeSessions.length >= MAX_SESSIONS) {
            const oldestSession = activeSessions[0];
            await prisma.refreshToken.update({
                where: { id: oldestSession.id },
                data: { revokedAt: new Date() }
            });
        }
    },

    // Memutar (rotate) token penyegaran
    async rotate(oldHashedToken, newHashedToken, userId, expiresAt) {

        // Transaksi untuk mencabut token lama dan membuat token baru
        await prisma.$transaction([
            prisma.refreshToken.update({
                where: { token: oldHashedToken },
                data: { revokedAt: new Date() }
            }),
            prisma.refreshToken.create({
                data: {
                    token: newHashedToken,
                    userId,
                    expiresAt
                }
            })
        ]);
    },

    // Membuat token penyegaran baru
    async create(hashedToken, userId, expiresAt) {
        await prisma.refreshToken.create({
            data: {
                token: hashedToken,
                userId,
                expiresAt
            }
        });
    },

    // Mencabut semua token penyegaran untuk pengguna tertentu
    async forceRevoke(userId) {
        await prisma.refreshToken.updateMany({
            where: {
                userId: userId,
                revokedAt: null
            },
            data: {
                revokedAt: new Date()
            }
        });
    }
}