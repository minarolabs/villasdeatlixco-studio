import {defineArrayMember, defineField, defineType} from 'sanity'
import {imageAlt} from './editorialImage'

const statuses = [
  {title: 'Propuesta', value: 'propuesta'},
  {title: 'En evaluación', value: 'en-evaluacion'},
  {title: 'En desarrollo', value: 'en-desarrollo'},
  {title: 'Completada', value: 'completada'},
]

export const initiative = defineType({
  name: 'initiative',
  title: 'Iniciativa o mejora',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Resumen',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'description', title: 'Descripción ampliada', type: 'text'}),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Estado de la iniciativa',
      type: 'string',
      options: {list: statuses},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'proposedAt', title: 'Fecha de propuesta', type: 'date'}),
    defineField({
      name: 'updatedAt',
      title: 'Fecha de actualización pública',
      type: 'date',
      validation: (rule) =>
        rule.custom((update, {document}) => {
          const proposed = document?.proposedAt
          if (!update || typeof proposed !== 'string') return true
          return update >= proposed || 'La actualización no puede ser anterior a la propuesta.'
        }),
    }),
    defineField({name: 'progressNote', title: 'Nota de avance', type: 'text'}),
    defineField({
      name: 'images',
      title: 'Imágenes',
      type: 'array',
      of: [defineArrayMember({type: 'image', options: {hotspot: true}, fields: [imageAlt()]})],
    }),
    defineField({
      name: 'documents',
      title: 'Documentos públicos',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'documentLink',
          title: 'Enlace a documento',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Nombre',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'Enlace',
              type: 'url',
              validation: (rule) => rule.required().uri({scheme: ['https']}),
            }),
          ],
        }),
      ],
    }),
  ],
})
