import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      // Node par défaut ; un test de composant demande le DOM avec « // @vitest-environment happy-dom »
      environment: 'node',
      // Vitest vide les fichiers CSS ; la page Design system lit celui-ci
      css: { include: /tokens\.css/ },
      include: ['tests/unit/**/*.test.ts'],
    },
  }),
)
