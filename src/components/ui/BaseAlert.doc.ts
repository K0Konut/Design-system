import { l, type Fiche } from '../../docs/fiche'

export default {
  name: 'BaseAlert',
  family: 'composants',
  order: 28,
  usage: l('Un message qui reste dans la page.', 'A message that stays on the page.'),
  fond: 'nuit',
  frame: 'max-width: 34rem; margin-inline: auto',
  props: [
    {
      name: 'title',
      type: 'string',
      required: true,
      description: l('L’essentiel, en une phrase', 'The main point, in one sentence'),
    },
    {
      name: 'tone',
      type: "'info' | 'success' | 'error'",
      default: 'info',
      description: l('Couleur et icône', 'Colour and icon'),
    },
    {
      name: 'closeLabel',
      type: 'string',
      description: l(
        'Nom du bouton de fermeture ; sans lui, pas de bouton',
        'Name of the close button; without it, no button',
      ),
    },
  ],
  slots: [
    { name: 'default', description: l('Le détail, sous le titre', 'The detail, under the title') },
  ],
  events: [
    {
      name: 'close',
      description: l(
        'Le bouton a été pressé : à toi de retirer le message',
        'The button was pressed: you remove the message',
      ),
    },
  ],
  controls: [
    {
      key: 'title',
      label: l('Titre', 'Title'),
      type: 'text',
      initial: l('Le mur n’a pas été enregistré.', 'The wall was not saved.'),
    },
    {
      key: 'slot',
      label: l('Détail', 'Detail'),
      type: 'text',
      initial: l('Vérifie ta connexion, puis réessaie.', 'Check your connection, then try again.'),
    },
    {
      key: 'tone',
      label: l('Ton', 'Tone'),
      type: 'select',
      initial: 'error',
      options: ['info', 'success', 'error'],
    },
    { key: 'closeLabel', label: l('Bouton fermer', 'Close button'), type: 'text', initial: '' },
  ],
  a11y: l(
    'Le ton doit se comprendre au texte. Si le message apparaît après coup, ajoute `role="alert"` ou `role="status"`.',
    'The tone must be clear from the text. If the message shows up later, add `role="alert"` or `role="status"`.',
  ),
  reduced: l('Rien ne bouge.', 'Nothing moves.'),
  limits: l(
    'Pour confirmer une action en passant, prends BaseToast.',
    'To confirm an action in passing, use BaseToast.',
  ),
} satisfies Fiche
