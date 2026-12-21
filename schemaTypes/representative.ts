import {defineField, defineType} from 'sanity'
import {editorialImage} from './editorialImage'

export const representative = defineType({
  name: 'representative',
  title: 'Integrante de la mesa directiva',
  type: 'document',
  description: 'Registra únicamente información autorizada para el portal público.',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre público',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Cargo',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    editorialImage('photo', 'Foto autorizada'),
  ],
})
