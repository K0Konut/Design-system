import { describe, expect, it } from 'vitest'
import { forceQuery } from '../../src/docs/forceMotion'
import { highlight } from '../../src/docs/highlight'
import { contrast, TOKENS } from '../../src/docs/tokens'
import { langOf, pathTo } from '../../src/router/pages'

const sources = import.meta.glob<string>('../../src/components/**/*.vue', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const kinds = (code: string) =>
  highlight(code)
    .filter((t) => t.kind !== 'text')
    .map((t) => [t.kind, t.text])

describe('coloration du code', () => {
  it('rend chaque fichier au caractère près', () => {
    for (const code of Object.values(sources))
      expect(
        highlight(code)
          .map((t) => t.text)
          .join(''),
      ).toBe(code)
  })

  it('distingue mots-clés, chaînes, balises et commentaires', () => {
    expect(kinds("import A from './a' // fin")).toEqual([
      ['keyword', 'import'],
      ['keyword', 'from'],
      ['string', "'./a'"],
      ['comment', '// fin'],
    ])
    expect(kinds('<!-- if --><A v-if="ok" />')).toEqual([
      ['comment', '<!-- if -->'],
      ['tag', '<A'],
      ['keyword', 'v-if'],
      ['string', '"ok"'],
      ['tag', '/>'],
    ])
  })

  it('ne prend pas une adresse pour un commentaire', () => {
    expect(kinds('https://costamask.dev')).toEqual([])
  })
})

it('force ou annule les animations réduites, sans toucher au reste de la condition', () => {
  const query = '(min-width: 768px) and (prefers-reduced-motion: reduce)'
  expect(forceQuery(query, true)).toBe('(min-width: 768px) and (min-width: 0px)')
  expect(forceQuery(query, false)).toBe('(min-width: 768px) and (max-width: -1px)')
  expect(forceQuery('(prefers-reduced-motion: no-preference)', true)).toBe('(max-width: -1px)')
})

it('lit les tokens hors surcharges de mouvement réduit, et mesure les contrastes', () => {
  expect(TOKENS['poster-tilt']).toBe('-2deg')
  expect(TOKENS['lime-500']).toBe('#c7ff00')
  expect(contrast('rgb(0, 0, 0)', 'rgb(255, 255, 255)')).toBeCloseTo(21)
})

it('construit les adresses des deux langues', () => {
  expect(pathTo('composants', 'fr', 'letter-reveal')).toBe('/fr/composants/letter-reveal')
  expect(pathTo('composants', 'en', 'letter-reveal')).toBe('/en/components/letter-reveal')
  expect(langOf('/en')).toBe('en')
  expect(langOf('/enfin')).toBe('fr')
  expect(langOf('/apercu/en/letter-reveal')).toBe('en')
})
