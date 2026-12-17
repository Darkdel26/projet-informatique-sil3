import { z } from 'zod'

export const etudiantSchema = z.object({
    nom: z.string()
        .trim()
        .min(2, 'Le nom doit contenir au moins 2 caractères.')
        .max(50, 'Le nom est trop long.'),

    prenom: z.string()
        .trim()
        .min(2, 'Le prénom doit contenir au moins 2 caractères.')
        .max(50, 'Le prénom est trop long.'),

    email: z.string()
        .trim()
        .email('Adresse email invalide.')
        .max(255),

    matricule: z.string()
        .trim()
        .min(3, 'Le matricule doit contenir au moins 3 caractères.')
        .max(30),

    contact: z.string()
        .trim()
        .min(8, 'Numéro de téléphone invalide.')
        .max(30),

    password: z.string()
        .min(8, 'Le mot de passe doit contenir au moins 8 caractères.')
        .max(100, 'Le mot de passe est trop long.'),

    confirmPassword: z.string()
        .min(1, 'Veuillez confirmer le mot de passe.'),

}).refine(
    (data) => data.password === data.confirmPassword,
    {
        message: 'Les mots de passe ne correspondent pas.',
        path: ['confirmPassword'],
    }
)