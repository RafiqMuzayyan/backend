const prisma = require('../lib/db');
const { tokenService } = require('../services/token.service');
const { authService } = require('../services/auth.service');
const { badRequest } = require("../utils/httpError");
const bcrypt = require('bcrypt');

exports.register = async (req, res, next) => {
    try{
        const { name, email, password } = req.body;

        const emailCheck = await prisma.user.findUnique({
            where: { email }
        })
        if (emailCheck) {
            throw badRequest('Email already in use');
        }

        const hashed = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashed
            }
        })

        res.status(201).json({ message: 'User registered successfully', userId: user.id, email: user.email });
    } catch (err) {
        next(err);
    }
}

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        //login
        const { accessToken, refreshToken} = await authService.login(email, password);

        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: false, // set to true if using https and in production
            sameSite: 'lax', // set to 'none' if using https and in production
            maxAge: 10 * 60 * 1000 // 10 minutes
        })

        //set cookie
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: false, // set to true if using https and in production
            sameSite: 'lax', // set to 'none' if using https and in production
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        })

        res.json({ 
            message: 'Login successful',
        });
    } catch (err) {
        next(err);
    }
}

exports.logout = async (req, res) => {
    try {

        //ambil refresh token dari cookie
        const refreshToken = req.cookies.refreshToken;
        const accessToken = req.cookies.accessToken;
        if (!refreshToken || !accessToken) {
           res.clearCookie('refreshToken', {
                httpOnly: true,
                secure: false,
                sameSite: 'lax',
                path: '/'
            });

            res.clearCookie('accessToken', {
                httpOnly: true,
                secure: false,
                sameSite: 'lax',
                path: '/'
            });
            return res.status(204).end();
        }

        //hash token
        const hashedRefreshToken = tokenService.hash(refreshToken);

        //revoke token di database
        await prisma.refreshToken.updateMany({
            where: { 
                token: hashedRefreshToken,
                revokedAt: null 
            },
            data: { revokedAt: new Date() }
        });

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/'
        });

        res.clearCookie('accessToken', {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/'
        });
        return res.status(204).end();
    } catch (err) {
        next(err);
    }
}

exports.me = async (req, res, next) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: { id: true, name: true, email: true }
        });
        res.json({ user });
    } catch (err) {
        next(err);
    }
}

exports.refreshToken = async (req, res, next) => {
    try {
        //ambil refresh token dari cookie
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) {
            throw badRequest('Refresh token not found');
        }

        //refresh token
        const { accessToken, refreshToken: newRefreshToken } = await authService.refresh(refreshToken);

        //set cookie
        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            secure: false, // set to true if using https and in production
            sameSite: 'lax', // set to 'none' if using https and in production
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });
        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: false, // set to true if using https and in production
            sameSite: 'lax', // set to 'none' if using https and in production
            maxAge: 10 * 60 * 1000 // 10 minutes
        })

        

        res.json({ message: 'Token refreshed successfully' });
    } catch (err) {
       res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/'
        });

        res.clearCookie('accessToken', {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/'
        });
        next(err);
    }
}
