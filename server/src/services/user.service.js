import { prisma } from '../config/prisma.js';
import { ApiError } from '../utils/ApiError.js';

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  status: user.status,
  branch: user.branch,
  createdAt: user.createdAt
});

export const userService = {
  async list() {
    const users = await prisma.user.findMany({ include: { branch: true }, orderBy: { createdAt: 'desc' } });
    return users.map(publicUser);
  },

  async update(id, data) {
    try {
      const user = await prisma.user.update({
        where: { id },
        data,
        include: { branch: true }
      });
      return publicUser(user);
    } catch {
      throw new ApiError(404, 'Usuario no encontrado.');
    }
  }
};
