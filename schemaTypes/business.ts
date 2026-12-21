import {defineField, defineType} from 'sanity'
import {editorialImage} from './editorialImage'

export const business = defineType({
  name: 'business',
  title: 'Negocio comunitario',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    editorialImage('image', 'Imagen o logotipo'),
    defineField({
      name: 'contact',
      title: 'Contacto público',
      description: 'Incluye solo datos que el negocio autorizó para publicar.',
      type: 'object',
      fields: [
        defineField({name: 'phone', title: 'Teléfono', type: 'string'}),
        defineField({name: 'whatsapp', title: 'WhatsApp', type: 'string'}),
        defineField({name: 'email', title: 'Correo público', type: 'email'}),
      ],
    }),
    defineField({
      name: 'websiteUrl',
      title: 'Sitio web',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'approvedForPublication',
      title: 'Autorización confirmada',
      description:
        'Confirma que el negocio autorizó la publicación del perfil y sus datos visibles.',
      type: 'boolean',
      validation: (rule) =>
        rule
          .required()
          .custom((value) => value === true || 'Confirma la autorización antes de publicar.'),
    }),
  ],
})
