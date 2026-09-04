# RAG não é só um prompt: arquitetura de software pra IA robusta

Slidev deck. Brazilian Portuguese. SCTI / UENF 2026.

## Run

```bash
npm install
npm run dev
```

Opens at http://localhost:3030. Press `o` for overview, `d` for dark, `p` for presenter mode.

## Presenter mode

Append `/presenter` to URL: http://localhost:3030/presenter — shows speaker notes, next slide, timer.

## Export to PDF

`playwright-chromium` already declared as dep (required by `slidev export`).

```bash
npm run export
# or explicit format:
npm run export:pdf
```

Outputs `slides-export.pdf`.

## Files

- `slides.md` — deck content (pt-BR), all acts, presenter notes, Mermaid, code blocks.
- `style.css` — nyxvamp "veil" palette via CSS variables, applied to Slidev theme vars.
- `setup/shiki.ts` — loads custom nyxvamp-veil TextMate theme for code blocks.
- `setup/shiki/nyxvamp-veil.tmTheme.json` — fetched from [nyxvamp-theme/vscode](https://github.com/nyxvamp-theme/vscode), JSONC comments stripped.

## Code theme

Using **nyxvamp-veil** (speaker's own VS Code theme) as the Shiki theme. If you prefer a built-in, edit `setup/shiki.ts` and replace with `'catppuccin-mocha'` or `'dracula'`.

## Fonts

Body **Inter**, headings **Space Grotesk**, mono **JetBrains Mono**. Auto-loaded via Slidev `fonts:` headmatter. Change in `slides.md` headmatter.

## Notes

- All slides in pt-BR. Identifiers/code in English.
- Pacing target: ~100 min of content + ~20 min Q&A, inside a 2h slot. No break, no live demo.
- Spine: two real systems (jIM at Infinite Pay, new-gen.ai) -> the FCIS pattern emerges from them.
- Diagrams: Mermaid (flowcharts). Labels pt-BR.
