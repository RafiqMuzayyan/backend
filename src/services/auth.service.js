const bcrypt = require('bcrypt');
const prisma = require('../lib/db');
const { tokenService } = require('../services/token.service');
const { sessionService } = require('../services/session.service');
const { unauthorized, badRequest } = require("../utils/httpError");

exports.authService = {

    //login method
    async login(email, password) {

        //validasi input
        if (!email || !password) {
            throw badRequest('Email and password are required');
        }

        //cek user di database
        const user = await prisma.user.findUnique({
            where: { email }
        });
        if (!user) {
            throw unauthorized('Invalid email or password');
        }

        //cek password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw unauthorized('Invalid email or password');
        }

        //enforce session limit
        await sessionService.enforceLimit(user.id);

        //generate tokens
        const refreshToken = tokenService.generateRefresh();
        const hashedRefreshToken = tokenService.hash(refreshToken);
        await sessionService.create(
            hashedRefreshToken,
            user.id,
            tokenService.refreshExpiryDate()
        );
        return {
            accessToken: tokenService.generateAccess(user.id),
            refreshToken
        }
    },

    //refresh method
    async refresh(refreshToken) {
        const hashedToken = tokenService.hash(refreshToken); //hash token
        const tokenInDb = await prisma.refreshToken.findUnique({ //cek token di database
            where: { token: hashedToken }
        });
        if (!tokenInDb) {
            throw unauthorized('Invalid refresh token');
        }

        //cek apakah token sudah dicabut atau kadaluarsa
        if (tokenInDb.revokedAt) {
            await prisma.refreshToken.updateMany({
                where: { 
                    userId: tokenInDb.userId,
                },
                data: { revokedAt: new Date() }
            });
            
            throw unauthorized('Refresh token has been revoked');
        }

        //cek kadaluarsa
        if (tokenInDb.expiresAt < new Date()) {
            throw unauthorized('Refresh token has expired');
        }

        //Enforce session limit dan rotate token
        await sessionService.enforceLimit(tokenInDb.userId);
        const newRefreshToken = tokenService.generateRefresh();
        const newHashedToken = tokenService.hash(newRefreshToken);
        await sessionService.rotate(
            hashedToken,
            newHashedToken,
            tokenInDb.userId,
            tokenService.refreshExpiryDate()
        );
        return {
            accessToken: tokenService.generateAccess(tokenInDb.userId),
            refreshToken: newRefreshToken
        }
    },

    async forceRevoke(userId) {
       
    }
}