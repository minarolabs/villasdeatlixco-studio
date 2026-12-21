import {defineField, defineType} from 'sanity'
import {editorialImage} from './editorialImage'

export const event = defineType({
  name: 'event',
  title: 'Evento de Vive Villas',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Descripción',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'startsAt',
      title: 'Fecha y hora de inicio',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endsAt',
      title: 'Fecha y hora de fin',
      type: 'datetime',
      validation: (rule) =>
        rule.custom((end, {document}) => {
          const start = document?.startsAt
          if (!end || typeof start !== 'string') return true
          return Date.parse(end) > Date.parse(start) || 'El fin debe ser posterior al inicio.'
        }),
    }),
    defineField({
      name: 'location',
      title: 'Lugar',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    editorialImage('image', 'Imagen'),
    defineField({
      name: 'registrationUrl',
      title: 'Enlace de registro',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
  ],
})
