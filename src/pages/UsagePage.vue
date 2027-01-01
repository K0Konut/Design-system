<script setup lang="ts">
import CodeBlock from '../components/site/CodeBlock.vue'
import SourceFile from '../components/site/SourceFile.vue'
import TextLink from '../components/ui/TextLink.vue'
import { useSite } from '../composables/useSite'
import { installCommand } from '../docs/registry'

const { lang, to } = useSite()

const FONTS = [
  { name: 'Bagel Fat One', file: 'bagel-fat-one-latin.woff2', licence: 'OFL-bagelfatone.txt' },
  { name: 'Fraunces', file: 'fraunces-italic-latin.woff2', licence: 'OFL-fraunces.txt' },
  { name: 'Manrope', file: 'manrope-latin.woff2', licence: 'OFL-manrope.txt' },
  { name: 'JetBrains Mono', file: 'jetbrains-mono-latin.woff2', licence: 'OFL-jetbrainsmono.txt' },
]
const MAIN = `import { createApp } from 'vue'
import './styles/tokens.css'
import './styles/base.css'
import App from './App.vue'
import { vReveal } from './directives/reveal'

createApp(App).directive('reveal', vReveal).mount('#app')
`
const HEAD = `<script>
  document.documentElement.classList.add('js')
${'</' + 'script>'}
`
</script>

<template>
  <article class="prose">
    <template v-if="lang === 'fr'">
      <h1 class="display">Utiliser un composant</h1>
      <p class="lead">Une préparation à faire une seule fois, puis une commande par brique.</p>
      <p>
        À lancer à la racine d’un projet Vue avec TypeScript. Chaque fiche donne la commande de sa
        brique, onglet Code. Elle ajoute la brique, les styles et tout ce dont elle a besoin, et
        demande avant de remplacer un fichier que tu as modifié. Il te reste alors les étapes 2 et
        3.
      </p>
      <CodeBlock :code="installCommand('base-button')" label="Terminal" />
      <p>Deux cas à connaître :</p>
      <ul>
        <li>
          Sans <code>vue-router</code>, les briques marchent, mais la vérification des types échoue
          pour celles qui peuvent être un lien. Lance <code>npm install vue-router</code>.
        </li>
        <li>
          Si ton projet utilise déjà shadcn-vue avec un préfixe Tailwind, copie à la main : l’outil
          ajouterait ce préfixe aux classes, et les briques perdraient leur style.
        </li>
      </ul>
      <p>Tu préfères copier à la main ? Suis les quatre étapes.</p>

      <h2>1. Copie les styles</h2>
      <p>
        <code>tokens.css</code> contient les couleurs, les tailles et les durées.
        <code>base.css</code> contient les six fonds et quelques classes partagées. Attention, il
        remet aussi à zéro les marges de la page.
      </p>
    </template>
    <template v-else>
      <h1 class="display">Use a component</h1>
      <p class="lead">Set up once, then run one command per brick.</p>
      <p>
        Run it at the root of a Vue project with TypeScript. Each component page gives its own
        command, in the Code tab. It adds the brick, the styles and everything it needs, and asks
        before replacing a file you have changed. Only steps 2 and 3 are then left to do.
      </p>
      <CodeBlock :code="installCommand('base-button')" label="Terminal" />
      <p>Two cases to know about:</p>
      <ul>
        <li>
          Without <code>vue-router</code>, the bricks work, but type checking fails for those that
          can be a link. Run <code>npm install vue-router</code>.
        </li>
        <li>
          If your project already uses shadcn-vue with a Tailwind prefix, copy by hand: the tool
          would add that prefix to the classes, and the bricks would lose their styles.
        </li>
      </ul>
      <p>Rather copy by hand? Follow the four steps.</p>

      <h2>1. Copy the styles</h2>
      <p>
        <code>tokens.css</code> holds the colours, sizes and durations. <code>base.css</code> holds
        the six backgrounds and a few shared classes. Note that it also resets the page margins.
      </p>
    </template>
    <SourceFile file="styles/tokens.css" />
    <SourceFile file="styles/base.css" />

    <h2>{{ lang === 'fr' ? '2. Prépare l’application' : '2. Set up the app' }}</h2>
    <p v-if="lang === 'fr'">
      Importe les styles une fois. La directive <code>v-reveal</code> sert aux briques qui
      apparaissent au défilement ; copie-la depuis
      <TextLink :to="to('composants', 'v-reveal')">sa page</TextLink>.
    </p>
    <p v-else>
      Import the styles once. The <code>v-reveal</code> directive is used by bricks that appear on
      scroll; copy it from <TextLink :to="to('composants', 'v-reveal')">its page</TextLink>.
    </p>
    <CodeBlock :code="MAIN" label="src/main.ts" />
    <p v-if="lang === 'fr'">
      Ajoute cette ligne dans le <code>&lt;head&gt;</code> : elle permet à
      <code>LetterReveal</code> de cacher son texte avant de l’animer, seulement quand JavaScript
      est là.
    </p>
    <p v-else>
      Add this line to the <code>&lt;head&gt;</code>: it lets <code>LetterReveal</code> hide its
      text before animating it, only when JavaScript is available.
    </p>
    <CodeBlock :code="HEAD" label="index.html" />

    <h2>{{ lang === 'fr' ? '3. Ajoute les polices' : '3. Add the fonts' }}</h2>
    <p>
      {{
        lang === 'fr'
          ? 'Facultatif, pour le rendu exact. Range-les dans public/fonts.'
          : 'Optional, for the exact look. Put them in public/fonts.'
      }}
    </p>
    <ul>
      <li v-for="font in FONTS" :key="font.file">
        <TextLink :href="`/fonts/${font.file}`" download>{{ font.name }}</TextLink>,
        <TextLink :href="`/fonts/${font.licence}`"
          >{{ lang === 'fr' ? 'licence' : 'license' }}
          <span class="sr-only">{{ font.name }}</span></TextLink
        >
      </li>
    </ul>

    <template v-if="lang === 'fr'">
      <h2>4. Copie ta première brique</h2>
      <p>
        Prends
        <TextLink :to="to('composants', 'base-button')">BaseButton</TextLink>. Onglet Code, copie la
        source dans <code>src/components/ui/BaseButton.vue</code>. Plus bas, la partie Dépendances
        liste trois fichiers à copier aussi. Colle ensuite l’exemple d’utilisation dans ta page.
      </p>
      <p>
        Garde la même arborescence que les chemins affichés, et les imports marchent sans rien
        changer.
      </p>
    </template>
    <template v-else>
      <h2>4. Copy your first brick</h2>
      <p>
        Take <TextLink :to="to('composants', 'base-button')">BaseButton</TextLink>. In the Code tab,
        copy the source into <code>src/components/ui/BaseButton.vue</code>. Further down,
        Dependencies lists three more files to copy. Then paste the usage example into your page.
      </p>
      <p>Keep the same folders as the paths shown, and the imports work as they are.</p>
    </template>
  </article>
</template>
