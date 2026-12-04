<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- One page per language: `src/routes/index.tsx` (Georgian, default) and `src/routes/en.tsx` (English) both render `<Site lang>` from `src/components/site/`. Why: each language gets its own crawlable URL without duplicating layout.
- All visible copy, menu items and gallery entries live in `src/lib/site-content.ts`, with both `ka` and `en` for every string. Why: one place to edit, and no text can ship in one language only.
- Sections are in-page anchors (`SECTION_IDS`), navigated with `go()` in `Site.tsx`, which plays the transition curtain. Why: every section switch must show the Georgian transition.
- The selected menu category is the `menu` search param, set with `<Link search>`. Why: tabs stay shareable and work before scripts load.
- Label text uses the `caps` utility, never `uppercase`. Why: Georgian has no capitals and uppercasing can break glyphs.
- The intro (`Preloader`) is CSS-only and mounted in `__root.tsx`. Why: it must end without scripts and not replay on language switch.
