import { z } from 'zod';

const roleSchema = z.enum(['ADMIN', 'SALES', 'CLIENT']);

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Correo invalido.'),
    password: z.string().min(1, 'La contrasena es obligatoria.'),
    role: roleSchema
  })
});

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres.'),
    email: z.string().email('Correo invalido.'),
    password: z.string().min(8, 'La contrasena debe tener al menos 8 caracteres.')
  })
});

export const recoverySchema = z.object({
  body: z.object({
    email: z.string().email('Correo invalido.')
  })
});

export const resetPasswordSchema = z.object({
  body: z.object({
    token: z.string().min(10, 'Token invalido.'),
    password: z.string().min(8, 'La nueva contrasena debe tener al menos 8 caracteres.')
  })
});
