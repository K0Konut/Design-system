/* Coloration du code en quatre teintes (DA § 2), sans bibliothèque : assez pour du Vue, du TypeScript et du CSS.
   shortcut: une seule lecture par expression régulière, sans analyse du langage ; passer à Shiki si une
   coloration fausse devient gênante. */

export type TokenKind = 'comment' | 'string' | 'tag' | 'keyword' | 'text'
export interface Token {
  kind: TokenKind
  text: string
}

const RULES: [Exclude<TokenKind, 'text'>, string][] = [
  ['comment', String.raw`<!--[\s\S]*?-->|/\*[\s\S]*?\*/|(?<![:\w])//[^\n]*`],
  ['string', String.raw`"[^"\n]*"|'(?:[^'\\\n]|\\.)*'|` + '`[^`]*`'],
  ['tag', String.raw`</?[A-Za-z][\w-]*|/?>`],
  [
    'keyword',
    String.raw`(?<![\w$.-])(?:import|export|from|const|let|function|return|if|else|for|of|in|new|type|interface|async|await|default|try|catch|typeof|satisfies|as|extends)(?![\w-])|@(?:media|keyframes|font-face)\b|(?<=[\s])v-[a-z-]+`,
  ],
]
const PATTERN = new RegExp(RULES.map(([kind, rule]) => `(?<${kind}>${rule})`).join('|'), 'g')

export function highlight(code: string): Token[] {
  const tokens: Token[] = []
  let end = 0
  for (const match of code.matchAll(PATTERN)) {
    if (match.index > end) tokens.push({ kind: 'text', text: code.slice(end, match.index) })
    const kind = RULES.find(([k]) => match.groups?.[k] !== undefined)![0]
    tokens.push({ kind, text: match[0] })
    end = match.index + match[0].length
  }
  if (end < code.length) tokens.push({ kind: 'text', text: code.slice(end) })
  return tokens
}
