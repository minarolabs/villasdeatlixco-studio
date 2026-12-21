import {defineField} from 'sanity'

export const imageAlt = () =>
  defineField({
    name: 'alt',
    title: 'Texto alternativo',
    description:
      'Si la imagen aporta información que no aparece en el texto, descríbela. Si solo decora, déjalo vacío.',
    type: 'string',
    validation: (rule) =>
      rule.custom(
        (value) => !value || Boolean(value.trim()) || 'Describe la imagen o deja el campo vacío.',
      ),
  })

export const editorialImage = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'image',
    options: {hotspot: true},
    fields: [imageAlt()],
  })
