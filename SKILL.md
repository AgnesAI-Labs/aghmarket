# Community plugin market

Find a community plugin for what the user wants, read what it does, install it
with the host's own package manager, then check that it actually loaded.
Everything here is read-only until the user agrees to the install command.

## When to use it

- The user asks whether a plugin exists for something ("有没有能发通知的插件？").
- The user wants to extend the harness but does not know a package name.
- The user pasted a plugin name and wants to know what it does before installing.

## The catalog

The curated public catalog is plain JSON, no key and no login:

- `https://awesome-dsh-plugin.com/plugins.json` — the entries.
- `https://awesome-dsh-plugin.com/readmes.json` — optional README text, keyed by
  the same entry names.

Fetch it with the host's own web/read capability. Prefer one fetch per
conversation and reuse the result; the catalog changes at most daily. If the
host has no network tool, say so and fall back to the entry's repository URL
that the user supplies — never invent entries.

Entry fields, exactly as the catalog names them:

| Field | Meaning |
| --- | --- |
| `name` | entry name, also the lookup key |
| `npm` | npm package to install; may be absent |
| `url` | source repository |
| `description.zh` / `description.en` | one-paragraph summary (some entries use a plain string) |
| `category` | one category or a list |
| `stars`, `downloads` | popularity signals from the catalog |
| `version` | version the catalog last saw |
| `page` | catalog page with screenshots and comments |

The top-level document is either an array or `{ plugins: [...] }`, optionally
with `updated` and `count`.

## Steps

1. **Search first, guess second.** Match the user's words against `name`, `npm`,
   both descriptions, categories and the repository URL, case-insensitively.
   If nothing matches, retry with one shorter keyword before concluding the
   catalog does not have it.
2. **Read before recommending.** Show at most ten matches as
   `name — category — stars/downloads` plus one sentence of description. Open
   the top candidate's full description before recommending it; never
   recommend a plugin you have only seen the name of.
3. **Show the install command, do not run it unasked.** The command is
   `agh plugins add <npm>`; an entry without `npm` can only be installed from
   its repository, so give the repository URL and say that. Installing changes
   the user's environment, so run it only after the user agrees, and say which
   package will be added.
4. **After an install, verify.** Run `agh plugins list` and confirm the row is
   present and enabled. A successful `add` is not proof that the plugin loaded;
   if the row is missing or blocked, report the state and the reason instead of
   claiming success.

## What the catalog does and does not promise

- It is a curated list of public entries; presence is not an endorsement.
- Star and download counts come from the catalog and are popularity signals
  only, not quality or safety guarantees.
- An entry may lag behind its repository; when they disagree, trust the
  repository and say so.
- Failures are reported with the reason and the next step. If the catalog host
  is unreachable or returns non-JSON, say which step failed and suggest
  retrying, checking a proxy, or reading the entry's repository directly.
