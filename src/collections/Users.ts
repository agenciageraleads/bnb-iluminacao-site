import { APIError, CollectionConfig } from 'payload'
import { PUBLICADOR } from '../access/publicador'

const Users: CollectionConfig = {
    slug: 'users',
    // Chave de API só para o perfil publicador (ver hook abaixo).
    auth: { useAPIKey: true },
    admin: {
        useAsTitle: 'email',
    },
    access: {
        read: ({ req }) => !!req.user,
    },
    hooks: {
        beforeValidate: [
            ({ data, originalDoc }) => {
                // Admin/editor com chave de API abriria um acesso total sem senha,
                // e a chave é legível por quem lê usuários no painel.
                const role = data?.role ?? originalDoc?.role
                const enabled = data?.enableAPIKey ?? originalDoc?.enableAPIKey
                if (enabled && role !== PUBLICADOR) {
                    throw new APIError('Chave de API só é permitida para o perfil Publicador.', 400, undefined, true)
                }
                return data
            },
        ],
    },
    fields: [
        // Email e Password são adicionados automaticamente pelo 'auth: true'
        {
            name: 'name',
            type: 'text',
            required: true,
        },
        {
            name: 'role',
            type: 'select',
            options: [
                { label: 'Admin', value: 'admin' },
                { label: 'Editor', value: 'editor' },
                { label: 'Publicador (blog, via API)', value: PUBLICADOR },
            ],
            defaultValue: 'admin',
            required: true,
        },
    ],
}

export default Users
