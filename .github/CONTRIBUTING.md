# Contributing translations to BIGTREETECH Wiki NEO

Use the Chinese document under `docs/` as the source. The example below translates MMB 2 into English. For another document or supported language, replace the source path and the `en` locale code throughout.

## Set up the project

Install Git, Node.js 24–26 and Corepack. If your Node.js distribution does not include Corepack, install it with `npm install --global corepack`. Run these commands from the repository root. Corepack uses the pnpm version specified in `package.json`.

```bash
corepack enable
pnpm install --frozen-lockfile
```

## Update a translation

Start with a clean working tree or back up your changes. Always specify the Chinese source file with `-i`. Omitting it processes the entire documentation tree.

If a translated page already exists without a matching TOML file, preserve the existing translation before proceeding. Extraction reads the Chinese source and existing TOML, so rebuilding from a new TOML can overwrite the translated page with Chinese text.

### Extract the source text

```bash
pnpm exec i18n-toolkit extract --no-translate --lang en -i docs/board-docs/mmb-series/mmb-2/mmb-2.mdx
```

The `--no-translate` option disables automatic translation. Extraction still updates the TOML file.

### Edit the translation

Open `i18n/en/docusaurus-plugin-content-docs/current/board-docs/mmb-series/mmb-2/mmb-2.toml`. Edit only the `translate` fields. Keep the keys, `origin` text, placeholders, code, links and image references intact. Check new or changed blocks for untranslated text, including content inside lists and tabs.

### Generate the translated page

```bash
pnpm exec i18n-toolkit build --no-translate --lang en -i docs/board-docs/mmb-series/mmb-2/mmb-2.mdx
```

Review the generated Markdown or MDX file next to the TOML. Make corrections in the TOML and rebuild. Direct edits to the generated page will be lost on the next build.

## Before submitting

- Compare the translation with the Chinese source. Verify instructions, warnings, values, units and formatting.
- Run `pnpm run build` to check all configured languages.
- Review `git diff` and `git status`. Include the TOML and its generated page in your [pull request](https://github.com/bigtreetech-beta/bigtreetech-wiki-neo/pulls). Leave unrelated files out.

## Request a new language

Open a [GitHub issue](https://github.com/bigtreetech-beta/bigtreetech-wiki-neo/issues) with the language name, locale code (for example, `fr`, `de` or `ja`) and any details that would help maintainers set up the locale.
