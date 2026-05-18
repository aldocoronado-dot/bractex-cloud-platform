import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  status: user.status,
  branchId: user.branchId,
  branch: user.branch || null
});

const signToken = (user) =>
  jwt.sign(
    {
      role: user.role,
      email: user.email
    },
    env.jwtSecret,
    {
      subject: user.id,
      expiresIn: env.jwtExpiresIn
    }
  );

export const authService = {
  async login({ email, password, role }) {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: { branch: true }
    });

    if (!user) {
      throw new ApiError(401, 'Credenciales invalidas.');
    }

    if (user.status !== 'ACTIVE') {
      throw new ApiError(403, 'Usuario inactivo. Contacta a administracion.');
    }

    if (user.role !== role) {
      throw new ApiError(403, 'El tipo de acceso seleccionado no coincide con tu cuenta.');
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);

    if (!isValid) {
      throw new ApiError(401, 'Credenciales invalidas.');
    }

    return {
      token: signToken(user),
      user: publicUser(user)
    };
  },

  async registerClient({ name, email, password }) {
    const normalizedEmail = email.toLowerCase().trim();
    const exists = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    if (exists) {
      throw new ApiError(409, 'Este correo ya esta registrado.');
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        passwordHash,
        role: 'CLIENT'
      },
      include: { branch: true }
    });

    return publicUser(user);
  },

  async requestPasswordRecovery({ email }) {
    const user = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
    const genericMessage = 'Si el correo existe, se genero un token de recuperacion.';

    if (!user) {
      return { message: genericMessage, token: null };
    }

    const token = crypto.randomBytes(32).toString('hex');
    const expires = new Date(Date.now() + 1000 * 60 * 30);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordResetToken: token,
        passwordResetExpires: expires
      }
    });

    return {
      message: genericMessage,
      token: env.nodeEnv === 'production' ? null : token
    };
  },

  async resetPassword({ token, password }) {
    const user = await prisma.user.findFirst({
      where: {
        passwordResetToken: token,
        passwordResetExpires: {
          gt: new Date()
        }
      }
    });

    if (!user) {
      throw new ApiError(400, 'Token de recuperacion invalido o expirado.');
    }

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash: await bcrypt.hash(password, 12),
        passwordResetToken: null,
        passwordResetExpires: null
      }
    });

    return true;
  },

  me(user) {
    return publicUser(user);
  }
};
