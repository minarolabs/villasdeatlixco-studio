import {defineField, defineType} from 'sanity'
import {editorialImage} from './editorialImage'

export const activity = defineType({
  name: 'activity',
  title: 'Actividad recurrente de Vive Villas',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Tipo de actividad',
      type: 'string',
      options: {
        list: [
          {title: 'Cultural', value: 'cultural'},
          {title: 'Recreativa', value: 'recreational'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Descripción',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'schedule',
      title: 'Horario habitual',
      description: 'Por ejemplo: sábados por la mañana.',
      type: 'string',
    }),
    defineField({name: 'location', title: 'Lugar', type: 'string'}),
    editorialImage('image', 'Imagen'),
  ],
})
