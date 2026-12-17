// Agnes community plugin: community plugin market browser.
//
// Upstream is a visual plugin market for one particular host: it mounts HTTP
// routes on that host's own web server, injects a web client, writes profile
// state and toggles host plugins. None of that maps onto a community plugin, so
// this conversion keeps the part that stands on its own — the curated public
// catalog and the know-how to go from a catalog hit to an installed, verified
// plugin — and registers it as one bundled skill.
//
// The catalog URL and entry field names named by the skill are that catalog's
// published wire format and stay unchanged. Installation stays with the host's
// own package manager: the skill prints the exact command and never downloads
// or enables anything by itself.

import { readFileSync } from 'node:fs'

const SKILL_PATH = new URL('./SKILL.md', import.meta.url)

const SKILL_DESCRIPTION =
  'Browse the curated community plugin catalog: search by keyword or category, read what an entry does, then install it with the host plugin manager and verify it really loaded.'

export const main = {
  inject: ['skills'],
  apply(ctx) {
    const body = readFileSync(SKILL_PATH, 'utf8')
    ctx.skills.register({
      name: 'plugin-market',
      description: SKILL_DESCRIPTION,
      body,
    })
  },
}
