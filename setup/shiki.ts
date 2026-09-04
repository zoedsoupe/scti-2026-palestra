import { defineShikiSetup } from '@slidev/types'
import nyxvampVeil from './shiki/nyxvamp-veil.tmTheme.json'

export default defineShikiSetup(() => {
  return {
    themes: {
      dark: nyxvampVeil as any,
      light: nyxvampVeil as any,
    },
    langs: [
      'elixir',
      'python',
      'javascript',
      'typescript',
      'bash',
      'json',
      'yaml',
      'markdown',
      'sql',
      'mermaid',
    ],
  }
})
