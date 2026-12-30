<!-- Logo B (DA § 4) : symbole Kokonut, « Koko » en Bagel, « Design » en Fraunces dans la couleur de mise en valeur -->
<template>
  <span class="logo">
    <svg viewBox="27 27 146 146" aria-hidden="true" focusable="false">
      <path d="M120 40H40V160H120" />
      <path d="M72 128V72H160V160" />
      <path d="M116 72V128" />
    </svg>
    <span>Koko<em class="hl">Design</em></span>
  </span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-family: var(--font-display);
  font-size: var(--text-logo);
  line-height: var(--leading-none);
  white-space: nowrap;
}
.hl {
  font-size: 1.1em;
}
/* En em : le symbole suit la taille du nom */
svg {
  flex: none;
  width: 1.5em;
  height: 1.5em;
  fill: none;
  stroke: currentColor;
  stroke-width: 22;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
