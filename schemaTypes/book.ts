import {defineField, defineType} from 'sanity'

export const book = defineType({
  name: 'book',
  title: 'Libro de la biblioteca',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Autoría',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'category', title: 'Categoría', type: 'string'}),
    defineField({name: 'summary', title: 'Resumen', type: 'text'}),
    defineField({
      name: 'availability',
      title: 'Disponibilidad',
      description: 'Déjalo vacío si la biblioteca no registra préstamos.',
      type: 'string',
      options: {
        list: [
          {title: 'Disponible', value: 'disponible'},
          {title: 'Prestado', value: 'prestado'},
        ],
      },
    }),
  ],
})
