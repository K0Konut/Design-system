import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'BaseRating',
  family: 'formulaires',
  order: 9,
  usage: l('Une note en étoiles, de une à cinq.', 'A star rating, from one to five.'),
  fond: 'violet',
  frame: 'max-width: 24rem; margin-inline: auto',
  bind: (v, lang) => ({ ...v, ...(lang === 'en' && { ofLabel: 'of' }) }),
  props: [
    {
      name: 'modelValue',
      type: 'number',
      required: true,
      description: l(
        'La note ; 0 tant qu’il n’y en a pas (`v-model`)',
        'The rating; 0 until there is one (`v-model`)',
      ),
    },
    {
      name: 'label',
      type: 'string',
      required: true,
      description: l('Nom du champ, toujours visible', 'Field name, always visible'),
    },
    { name: 'hint', type: 'string', description: l('Aide sous le champ', 'Help under the field') },
    {
      name: 'error',
      type: 'string',
      description: l(
        'Message d’erreur ; le champ est annoncé invalide',
        'Error message; the field is announced as invalid',
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: l('Désactivé : ni focus ni saisie', 'Disabled: no focus, no input'),
    },
    {
      name: 'max',
      type: 'number',
      default: '5',
      description: l('Nombre d’étoiles', 'Number of stars'),
    },
    {
      name: 'ofLabel',
      type: 'string',
      default: 'sur',
      description: l(
        'Mot lu entre la note et le maximum',
        'Word read between the rating and the maximum',
      ),
    },
    {
      name: 'name',
      type: 'string',
      description: l(
        'Nom envoyé par un formulaire natif, généré sinon',
        'Name sent by a native form, generated otherwise',
      ),
    },
    {
      name: 'required',
      type: 'boolean',
      default: 'false',
      description: l('Réponse obligatoire', 'Answer required'),
    },
  ],
  events: [
    {
      name: 'update:modelValue',
      description: l(
        'La nouvelle valeur ; `v-model` l’écoute pour toi',
        'The new value; `v-model` listens to it for you',
      ),
    },
  ],
  controls: [
    {
      key: 'label',
      label: l('Nom', 'Label'),
      type: 'text',
      initial: l('Ton avis sur ce mur', 'Your view of this wall'),
    },
    {
      key: 'modelValue',
      label: l('Note', 'Rating'),
      type: 'number',
      initial: 3,
      min: 0,
      max: 5,
      step: 1,
    },
    {
      key: 'max',
      label: l('Étoiles', 'Stars'),
      type: 'number',
      initial: 5,
      min: 3,
      max: 10,
      step: 1,
    },
    { key: 'hint', label: l('Aide', 'Hint'), type: 'text', initial: '' },
    { key: 'error', label: l('Erreur', 'Error'), type: 'text', initial: '' },
    { key: 'disabled', label: l('Désactivé', 'Disabled'), type: 'boolean', initial: false },
  ],
  a11y: l(
    'De vrais boutons radio : les flèches changent la note, chaque étoile est lue « 3 sur 5 ».',
    'Real radio buttons: arrows change the rating, each star reads “3 of 5”.',
  ),
  reduced: l(
    'L’étoile ne grossit plus sous le doigt ; les couleurs changent toujours.',
    'The star no longer grows when pressed; colours still change.',
  ),
  limits: l(
    'Une fois notée, la note ne revient pas à zéro. Pour afficher une moyenne, écris le chiffre.',
    'Once rated, it cannot go back to zero. To show an average, write the number.',
  ),
} satisfies Fiche
