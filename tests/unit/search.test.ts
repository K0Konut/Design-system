import { expect, it } from 'vitest'
import { ENTRIES } from '../../src/docs/catalogue'
import { search, SYNONYMS } from '../../src/docs/search'

const names = (query: string, family?: string) =>
  search(query, family).flatMap((group) => group.entries.map((entry) => entry.name))

it('montre tout sans recherche, et rien pour un mot inconnu', () => {
  expect(names('  ')).toHaveLength(ENTRIES.length)
  expect(search('zzz')).toEqual([])
})

it.each([
  ['base menu', 'BaseMenu'],
  ['BASEMENU', 'BaseMenu'],
  ['etiquette', 'BaseTag'],
  ['fil d’ariane', 'BaseBreadcrumb'],
  ["fil d'ariane", 'BaseBreadcrumb'],
  ['checkbox', 'BaseCheckbox'],
  ['popup', 'BaseModal'],
  ['loader', 'BaseSpinner'],
])('« %s » trouve %s', (query, name) => {
  expect(names(query)).toContain(name)
})

it('combine les mots entre eux et avec la famille', () => {
  expect(names('carte souris')).toEqual(['SpotlightCard'])
  expect(names('carte', 'mise-en-page')).toEqual(['PosterGrid', 'BentoGrid'])
})

it('ne donne de synonymes qu’à des briques qui existent', () => {
  const known = ENTRIES.map((entry) => entry.name)
  expect(Object.keys(SYNONYMS).filter((name) => !known.includes(name))).toEqual([])
})
