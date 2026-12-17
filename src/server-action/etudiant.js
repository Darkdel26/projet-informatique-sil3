'use server'

import { supabase } from '@/lib/supabase'
import { etudiantSchema } from '@/schemas/etudiant.schema'
import bcrypt from 'bcryptjs'
import { revalidatePath } from 'next/cache'

export async function creerEtudiant(prevState, formData) {
    const rawData = {
        nom: formData.get('nom'),
        prenom: formData.get('prenom'),
        email: formData.get('email'),
        matricule: formData.get('matricule'),
        contact: formData.get('contact'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
    }

    // Validation Zod
    const validation = etudiantSchema.safeParse(rawData)

    if (!validation.success) {
        return {
            success: false,
            message: 'Veuillez corriger les erreurs du formulaire.',
            errors: validation.error.flatten().fieldErrors,
        }
    }

    try {
        const data = validation.data

        // Hachage du mot de passe
        const hashedPassword = await bcrypt.hash(data.password, 12)

        // Insertion Supabase
        const { data: etudiant, error } = await supabase
            .from('etudiants')
            .insert({
                nom: data.nom,
                prenom: data.prenom,
                email: data.email,
                matricule: data.matricule,
                contact: data.contact,
                password: hashedPassword,
            })
            .select('id, nom, prenom, email, matricule, contact')
            .single()

        if (error) {
            console.error('Supabase:', error)

            if (error.code === '23505') {
                let field = 'email'

                if (error.message.includes('matricule')) {
                    field = 'matricule'
                } else if (error.message.includes('contact')) {
                    field = 'contact'
                }

                return {
                    success: false,
                    message: 'Cette information existe déjà.',
                    errors: {
                        [field]: [
                            field === 'email'
                                ? 'Cette adresse email est déjà utilisée.'
                                : field === 'contact'
                                    ? 'Ce numéro de téléphone est déjà utilisé.'
                                    : 'Ce matricule existe déjà.',
                        ],
                    },
                }
            }

            return {
                success: false,
                message: "Impossible d'enregistrer l'étudiant.",
                errors: {},
            }
        }

        revalidatePath('/admin/etudiants')

        return {
            success: true,
            message: 'Étudiant enregistré avec succès.',
            errors: {},
            data: etudiant,
        }

    } catch (error) {
        console.error('Erreur serveur:', error)

        return {
            success: false,
            message: 'Une erreur inattendue est survenue.',
            errors: {},
        }
    }
}