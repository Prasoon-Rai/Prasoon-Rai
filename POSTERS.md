# Portfolio artwork

Run `npm test` and `npm run build` with Node 22 or newer. Vercel serves `dist`.
The gallery reads public projects from GitHub. The original 28 prints are keyed
by repository ID in the snapshot and continue to use the hand-drawn designs.

## When a project appears

The **Project posters** GitHub Action checks public repositories hourly.
A newly discovered repo enters a queue for 24 hours starting at the first public
observation. This gives you time to edit the README, including for repositories
that were private. The first successful check after the wait releases the project.
Scheduling, caching and the gallery's ten-minute refresh can add time.
A repo that disappears during a check must wait another day after rediscovery.

The action reads the current public name, language, description and first 2,500
characters of the README at generation time. It sends those to GPT-4.1 mini
using the repository Actions secret `OPENAI_API_KEY`. Keep the key in GitHub
Actions only. The model returns drawing instructions which are validated,
saved in `site/generated.json` and rendered in the browser with Canvas.

The action handles at most three new prints per run and makes up to three
automatic attempts per project. API usage can incur charges. If a print fails,
the released project uses built-in artwork. Visiting the website makes no
OpenAI calls.

## Redraw a poster

Under **Actions → Project posters → Run workflow**, select main and enter the
repository name alone to regenerate a released print. This can incur another
API charge. The original collection and waiting projects are protected.
Leave the field empty for normal discovery. Check **Check the queue without
using OpenAI** to preview the queue without saving any changes.
