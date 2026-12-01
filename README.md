# Iron Path web (shut down)

Iron Path has shut down. This repository now deploys only a static shutdown notice:

- `/` shows the shutdown message.
- Every `/api/*` request returns `410 Gone` from `proxy.ts`, so RuneLite plugins that are still installed, Discord, and any old schedulers receive a fast response without running application code.
- Every other path redirects to `/`.

The full application (Supabase, RuneLite plugin API, Discord bot, Wiki catalog import, and analytics) is preserved at the `last-live-version` tag.

```sh
npm install
npm run dev
```
