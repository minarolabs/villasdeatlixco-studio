import {defineField, defineType} from 'sanity'

export const announcement = defineType({
  name: 'announcement',
  title: 'Noticias y avisos',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .max(120)
          .custom((value) => !value || Boolean(value.trim()) || 'Escribe un título.'),
    }),
    defineField({
      name: 'summary',
      title: 'Resumen',
      type: 'text',
      validation: (rule) =>
        rule
          .required()
          .max(300)
          .custom((value) => !value || Boolean(value.trim()) || 'Escribe un resumen.'),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          {title: 'Noticia', value: 'news'},
          {title: 'Aviso', value: 'notice'},
        ],
      },
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            value === undefined || value === 'news' || value === 'notice'
              ? true
              : 'Selecciona Noticia o Aviso.',
          ),
    }),
    defineField({
      name: 'publicationDate',
      title: 'Fecha editorial',
      description: 'Fecha que se muestra al público. No programa la publicación.',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Imagen de portada',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo',
          type: 'string',
          validation: (rule) =>
            rule
              .required()
              .custom((value) => !value || Boolean(value.trim()) || 'Describe la imagen.'),
        }),
      ],
    }),
    defineField({
      name: 'importance',
      title: 'Importancia',
      description: 'Si se deja vacía, la importancia es normal.',
      type: 'string',
      options: {
        list: [
          {title: 'Normal', value: 'normal'},
          {title: 'Alta', value: 'high'},
        ],
      },
      validation: (rule) =>
        rule.custom((value) =>
          value === undefined || value === 'normal' || value === 'high'
            ? true
            : 'Selecciona Normal o Alta.',
        ),
    }),
  ],
})
